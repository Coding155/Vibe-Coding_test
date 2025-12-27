import { useQuiz } from '../composables/useQuiz';

/**
 * useQuiz Composable の自動テスト
 */
export const runUseQuizTests = () => {
  console.log('🧪 Running useQuiz Composable Tests...');
  const results = [];
  const { state, startQuiz, answerQuestion } = useQuiz();

  // テスト1: 初期状態の確認
  results.push(state.currentQuestionIndex === -1 ? '✅ Init state Pass' : '❌ Init state Fail');

  // テスト2: スタート処理
  startQuiz();
  results.push(state.currentQuestionIndex === 0 ? '✅ Start quiz Pass' : '❌ Start quiz Fail');

  // テスト3: 回答時の進捗
  answerQuestion('lion');
  results.push(state.currentQuestionIndex === 1 ? '✅ Progression Pass' : '❌ Progression Fail');
  results.push(state.scores.lion === 1 ? '✅ Scoring Pass' : '❌ Scoring Fail');

  results.forEach(res => console.log(res));
  return results.every(r => r.includes('✅'));
};
