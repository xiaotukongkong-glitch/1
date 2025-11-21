
import { GoogleGenAI } from "@google/genai";
import { SceneType, PlayerStats, SCENE_CONFIG, ActionOption } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface NarrativeResponse {
  text: string;
  speaker: string;
  expression: string;
  nextOptions: {
    label: string;
    description: string;
    effect: Partial<PlayerStats>;
    promptKey: string;
  }[];
}

export const generateNarrative = async (
  scene: SceneType,
  action: string,
  stats: PlayerStats,
  currentDay: number
): Promise<NarrativeResponse> => {
  
  const model = "gemini-2.5-flash";
  
  const prompt = `
    你是一个日式高中生活恋爱模拟游戏（Galgame）的GM。
    
    【当前状态】
    - 天数: 第 ${currentDay} 天
    - 场景: ${SCENE_CONFIG[scene].label}
    - 玩家状态: 知识(${stats.knowledge}), 体力(${stats.energy}), 压力(${stats.stress}), 心情(${stats.mood})
    - 玩家刚刚执行的动作: "${action}"

    【任务】
    1. 生成一段剧情回应（中文，1-2句话）。如果是对话，请让美少女角色（名字叫"小爱"）说话。
    2. 决定美少女当前的表情 (expression)。
    3. **最重要**：根据当前剧情，生成 3 个玩家接下来的可选行动 (nextOptions)。
       - 选项要有随机性和趣味性（例如：不仅仅是"学习"，而是"偷看她的侧脸"或"在课本上画画"）。
       - 估算每个选项对属性的影响 (effect)。

    【输出格式】
    请仅返回纯 JSON 格式，不要包含 markdown 标记：
    {
      "speaker": "小爱" 或 "旁白" 或 "老师" 等,
      "text": "剧情内容...",
      "expression": "smiling" | "shy" | "angry" | "sad" | "surprised" | "neutral" (请选择最贴切的一个英文单词),
      "nextOptions": [
        {
          "label": "简短动作名(4-6字)",
          "description": "动作的详细描述",
          "promptKey": "用于传给下一次AI生成的完整指令",
          "effect": { "knowledge": 5, "mood": 2 } (数值仅供参考，可为负数)
        },
        ... (共3个)
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const responseText = response.text;
    if (!responseText) throw new Error("No response from AI");

    const parsed = JSON.parse(responseText);
    return parsed as NarrativeResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback structure
    return {
      speaker: "系统",
      text: "少女似乎正在发呆... (连接波动)",
      expression: "neutral",
      nextOptions: [
        { label: "尝试重连", description: "再次尝试与世界建立连接。", promptKey: "发呆", effect: {} },
        { label: "休息一下", description: "暂停一下脚步。", promptKey: "休息", effect: { energy: 5 } },
        { label: "环顾四周", description: "看看周围发生了什么。", promptKey: "观察", effect: { knowledge: 2 } }
      ]
    };
  }
};

export const generateExamQuestion = async (): Promise<{ question: string; options: string[]; answer: number }> => {
   const prompt = `
     生成一个有趣的高中水平单项选择题（历史、ACG文化、常识或数学）。
     语言：中文。
     返回 JSON: { "question": "题目", "options": ["A", "B", "C", "D"], "answer": 0-3 }
   `;
   
   try {
     const response = await ai.models.generateContent({
       model: "gemini-2.5-flash",
       contents: prompt,
       config: { responseMimeType: "application/json" }
     });
     return JSON.parse(response.text || "{}");
   } catch (e) {
     return {
       question: "鲁迅的原名是？",
       options: ["周树人", "周作人", "闰土", "孔乙己"],
       answer: 0
     };
   }
};

// Helper to get initial options for a scene start
export const getInitialOptionsForScene = (scene: SceneType): ActionOption[] => {
    const defaults: Record<string, ActionOption[]> = {
        default: [
            { id: '1', label: '观察环境', description: '看看周围有什么。', promptKey: '观察周围', effect: { knowledge: 2 } },
            { id: '2', label: '深呼吸', description: '调整一下状态。', promptKey: '深呼吸放松', effect: { stress: -5 } },
            { id: '3', label: '找人搭话', description: '试图寻找交流机会。', promptKey: '试图搭话', effect: { mood: 5 } }
        ]
    };
    return defaults.default;
};
