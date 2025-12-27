import { Animal, AnimalId } from '../types';
import { ANIMALS } from '../constants/quizData';

/**
 * 各動物のスコアを元に、最適な動物タイプを決定します。
 * 
 * 判定ルール:
 * 1. 最もスコアが高い動物を選出
 * 2. もしスコアが同じ場合は、Animal.priority の値が小さい方を優先する
 * 
 * @param scores 各動物IDをキー、点数を値とするオブジェクト
 * @returns 判定された動物データ
 */
export const getBestAnimal = (scores: Record<AnimalId, number>): Animal => {
  // すべての動物データをスコアと優先順位でソートする
  // 1. スコア降順（高い順）
  // 2. スコアが同じなら優先順位昇順（優先順位1位を優先）
  const sortedAnimals = [...ANIMALS].sort((a, b) => {
    const scoreA = scores[a.id] || 0;
    const scoreB = scores[b.id] || 0;

    if (scoreA !== scoreB) {
      return scoreB - scoreA; // スコアが高い順
    }
    
    // スコアが同じ場合は優先順位（小さい値ほど強い）で比較
    return a.priority - b.priority;
  });

  // 先頭の要素が最もふさわしい動物
  return sortedAnimals[0];
};
