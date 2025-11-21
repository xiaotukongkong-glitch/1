
export enum SceneType {
  MORNING_CLASS = 'MORNING_CLASS',
  LUNCH_BREAK = 'LUNCH_BREAK',
  AFTERNOON_CLASS = 'AFTERNOON_CLASS',
  ROOFTOP_SKIP = 'ROOFTOP_SKIP',
  CLUB_ACTIVITY = 'CLUB_ACTIVITY',
  EXAM_DAY = 'EXAM_DAY',
  EVENING_STUDY = 'EVENING_STUDY',
}

export interface PlayerStats {
  knowledge: number;
  energy: number;
  stress: number;
  mood: number;
}

export interface ActionOption {
  id: string;
  label: string; // 按钮上显示的简短文字
  description: string; // 详细描述
  cost?: Partial<PlayerStats>;
  effect?: Partial<PlayerStats>; // 预估效果
  promptKey: string; // 发送给AI的指令
}

export interface GameState {
  currentScene: SceneType;
  stats: PlayerStats;
  day: number;
  dialogue: string;
  speaker: string;
  characterExpression: string; // 新增：控制立绘表情
  currentOptions: ActionOption[]; // 新增：当前可用的动态选项
  isProcessing: boolean;
  history: string[];
}

export const SCENE_CONFIG: Record<SceneType, { label: string; backgroundSeed: number }> = {
  [SceneType.MORNING_CLASS]: { label: '早晨课程', backgroundSeed: 10 },
  [SceneType.LUNCH_BREAK]: { label: '午休食堂', backgroundSeed: 22 },
  [SceneType.AFTERNOON_CLASS]: { label: '下午课程', backgroundSeed: 33 },
  [SceneType.ROOFTOP_SKIP]: { label: '天台逃课', backgroundSeed: 14 },
  [SceneType.CLUB_ACTIVITY]: { label: '社团活动', backgroundSeed: 55 },
  [SceneType.EXAM_DAY]: { label: '期末考试', backgroundSeed: 199 },
  [SceneType.EVENING_STUDY]: { label: '深夜卧室', backgroundSeed: 88 },
};
