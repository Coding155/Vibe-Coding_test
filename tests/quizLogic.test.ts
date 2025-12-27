import { getBestAnimal } from '../lib/quizLogic';
import { AnimalId } from '../types';

/**
 * 簡易テストランナー
 */
export const runQuizLogicTests = () => {
  console.log('🧪 Running Quiz Logic Tests...');
  const results = [];

  // テストケース1: 単純な1位決定
  const scores1: Record<AnimalId, number> = {
    lion: 5,
    dolphin: 1,
    owl: 1,
    retriever: 1,
    cat: 0
  };
  const result1 = getBestAnimal(scores1);
  results.push(result1.id === 'lion' ? '✅ Case 1 Pass' : '❌ Case 1 Fail');

  // テストケース2: 全員0点の場合（優先順位1位のライオンになるべき）
  const scores2: Record<AnimalId, number> = {
    lion: 0,
    dolphin: 0,
    owl: 0,
    retriever: 0,
    cat: 0
  };
  const result2 = getBestAnimal(scores2);
  results.push(result2.id === 'lion' ? '✅ Case 2 Pass (Priority works)' : '❌ Case 2 Fail');

  // テストケース3: 同点1位（イルカとネコが3点ずつ。優先順位の高いイルカになるべき）
  const scores3: Record<AnimalId, number> = {
    lion: 0,
    dolphin: 3,
    owl: 0,
    retriever: 0,
    cat: 3
  };
  const result3 = getBestAnimal(scores3);
  results.push(result3.id === 'dolphin' ? '✅ Case 3 Pass (Tie-break works)' : '❌ Case 3 Fail');

  results.forEach(res => console.log(res));
  return results.every(r => r.includes('✅'));
};
