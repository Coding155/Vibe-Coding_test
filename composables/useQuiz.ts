import { reactive, computed } from 'vue';
import { QUESTIONS } from '../constants/quizData';
import { getBestAnimal } from '../lib/quizLogic';
import { AnimalId, QuizProgress } from '../types';

/**
 * 診断アプリのメイン状態を管理するフック
 */
export function useQuiz() {
  // アプリの内部状態（進捗、スコア、完了フラグ）
  const state = reactive<QuizProgress>({
    currentQuestionIndex: -1, // -1 はスタート画面の状態
    scores: {
      lion: 0,
      dolphin: 0,
      owl: 0,
      retriever: 0,
      cat: 0,
    },
    isCompleted: false,
  });

  /**
   * 現在表示すべき質問データ
   */
  const currentQuestion = computed(() => {
    if (state.currentQuestionIndex >= 0 && state.currentQuestionIndex < QUESTIONS.length) {
      return QUESTIONS[state.currentQuestionIndex];
    }
    return null;
  });

  /**
   * 診断を最初から開始する
   */
  const startQuiz = () => {
    state.currentQuestionIndex = 0;
    state.isCompleted = false;
    // スコアをリセット
    (Object.keys(state.scores) as AnimalId[]).forEach((key) => {
      state.scores[key] = 0;
    });
  };

  /**
   * 選択肢に回答した時の処理
   * @param targetAnimalId 加算対象の動物ID
   */
  const answerQuestion = (targetAnimalId: AnimalId) => {
    // スコアを加算
    state.scores[targetAnimalId]++;

    // 次の質問へ進むか、終了判定
    if (state.currentQuestionIndex < QUESTIONS.length - 1) {
      state.currentQuestionIndex++;
    } else {
      state.isCompleted = true;
    }
  };

  /**
   * 最終的な診断結果（動物データ）
   */
  const resultAnimal = computed(() => {
    if (!state.isCompleted) return null;
    return getBestAnimal(state.scores);
  });

  return {
    state,
    currentQuestion,
    startQuiz,
    answerQuestion,
    resultAnimal,
    totalQuestions: QUESTIONS.length,
  };
}
