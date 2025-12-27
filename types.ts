/**
 * 動物タイプのID定義
 */
export type AnimalId = 'lion' | 'dolphin' | 'retriever' | 'owl' | 'cat';

/**
 * 動物タイプの詳細データ型
 */
export interface Animal {
  id: AnimalId;
  name: string;
  catchphrase: string;
  description: string;
  priority: number; // 同点時の優先順位（値が小さいほど優先度が高い）
}

/**
 * 質問の選択肢型
 */
export interface Option {
  id: string;
  text: string;
  targetAnimalId: AnimalId;
}

/**
 * 質問データ型
 */
export interface Question {
  id: number;
  text: string;
  options: Option[];
}

/**
 * 診断の進捗状態型
 */
export interface QuizProgress {
  currentQuestionIndex: number;
  scores: Record<AnimalId, number>;
  isCompleted: boolean;
}
