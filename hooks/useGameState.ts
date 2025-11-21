
import { useState, useCallback } from 'react';
import { GameState, SceneType, PlayerStats, ActionOption, SCENE_CONFIG } from '../types';
import { generateNarrative, generateExamQuestion, getInitialOptionsForScene } from '../services/geminiService';

const INITIAL_STATS: PlayerStats = {
  knowledge: 20,
  energy: 80,
  stress: 10,
  mood: 60,
};

const INITIAL_STATE: GameState = {
  currentScene: SceneType.MORNING_CLASS,
  stats: INITIAL_STATS,
  day: 1,
  dialogue: "早安！今天也是充满希望的一天呢。我们要先做什么？",
  speaker: "小爱",
  characterExpression: "smiling",
  currentOptions: getInitialOptionsForScene(SceneType.MORNING_CLASS),
  isProcessing: false,
  history: [],
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [examData, setExamData] = useState<{ question: string, options: string[], answer: number } | null>(null);

  const updateStats = (effect: Partial<PlayerStats>) => {
    setGameState(prev => {
      const newStats = { ...prev.stats };
      if (effect.knowledge) newStats.knowledge = Math.min(100, Math.max(0, newStats.knowledge + effect.knowledge));
      if (effect.energy) newStats.energy = Math.min(100, Math.max(0, newStats.energy + effect.energy));
      if (effect.stress) newStats.stress = Math.min(100, Math.max(0, newStats.stress + effect.stress));
      if (effect.mood) newStats.mood = Math.min(100, Math.max(0, newStats.mood + effect.mood));
      return { ...prev, stats: newStats };
    });
  };

  const handleAction = async (action: ActionOption) => {
    // 1. Apply immediate stats
    if (action.effect) {
      updateStats(action.effect);
    }

    setGameState(prev => ({ ...prev, isProcessing: true }));

    // 2. Call AI
    const result = await generateNarrative(
      gameState.currentScene,
      action.promptKey,
      gameState.stats,
      gameState.day
    );

    // 3. Update state with AI response (Dialogue + New Options)
    setGameState(prev => ({
      ...prev,
      dialogue: result.text,
      speaker: result.speaker,
      characterExpression: result.expression,
      // Transform AI options to ActionOption type with IDs
      currentOptions: result.nextOptions.map((opt, idx) => ({
          id: `gen-${Date.now()}-${idx}`,
          label: opt.label,
          description: opt.description,
          promptKey: opt.promptKey,
          effect: opt.effect
      })),
      isProcessing: false,
      history: [...prev.history, `[${SCENE_CONFIG[prev.currentScene].label}] ${action.label}: ${result.text}`]
    }));
  };

  const jumpToScene = (scene: SceneType) => {
    setGameState(prev => ({
      ...prev,
      currentScene: scene,
      dialogue: `我们来到了${SCENE_CONFIG[scene].label}。接下来做什么呢？`,
      speaker: "系统",
      characterExpression: "neutral",
      currentOptions: getInitialOptionsForScene(scene), // Reset options for new scene
      examData: null
    }));

    if (scene === SceneType.EXAM_DAY) {
      startExam();
    } else {
        setExamData(null);
    }
  };

  const startExam = async () => {
    setGameState(prev => ({ ...prev, isProcessing: true, dialogue: "考试开始了，请听题...", speaker: "监考老师", characterExpression: "serious" }));
    const q = await generateExamQuestion();
    setExamData(q);
    setGameState(prev => ({ ...prev, isProcessing: false, dialogue: q.question, speaker: "试卷" }));
  };

  const answerExam = (optionIndex: number) => {
      if (!examData) return;
      
      const isCorrect = optionIndex === examData.answer;
      const reward = isCorrect ? 5 : -2;
      
      updateStats({ knowledge: reward, mood: isCorrect ? 10 : -10 });
      setGameState(prev => ({
          ...prev,
          dialogue: isCorrect ? "太好了！这题我正好复习过！" : "完了... 这题完全不会...",
          speaker: "内心独白",
          characterExpression: isCorrect ? "happy" : "sad"
      }));
      setExamData(null);
  };

  return {
    gameState,
    handleAction,
    jumpToScene,
    examData,
    answerExam
  };
};
