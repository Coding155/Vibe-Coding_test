import { Animal, Question } from '../types';

/**
 * 判定対象となる5種類の動物データ
 * personality_definitions.md に基づく
 */
export const ANIMALS: Animal[] = [
  {
    id: 'lion',
    name: 'ライオン',
    catchphrase: '百獣の王！圧倒的リーダー',
    description: '決断力があり、目標に向かって突き進む。周囲を引っ張る力がある。',
    priority: 1, // 最優先
  },
  {
    id: 'dolphin',
    name: 'イルカ',
    catchphrase: 'みんなの人気者！自由な表現者',
    description: '明るく社交的。アイデア豊富で、場を盛り上げるのが得意。',
    priority: 2,
  },
  {
    id: 'owl',
    name: 'フクロウ',
    catchphrase: '賢者の眼！冷静な戦略家',
    description: '分析が得意で計画的。ミスが少なく、本質を見抜く力がある。',
    priority: 3,
  },
  {
    id: 'retriever',
    name: 'レトリバー',
    catchphrase: '癒やしの天使！調和の守り人',
    description: '穏やかで聞き上手。チームの和を大切にし、人をサポートする。',
    priority: 4,
  },
  {
    id: 'cat',
    name: 'ネコ',
    catchphrase: '孤高の天才！マイペースの極み',
    description: '自分の世界を大切にする。直感に従い、縛られるのを嫌う。',
    priority: 5, // 最低優先
  },
];

/**
 * 全8問の質問データ
 */
export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: '休日の過ごし方は？',
    options: [
      { id: '1a', text: '仲間を集めてアクティブに活動', targetAnimalId: 'dolphin' },
      { id: '1b', text: '溜まっていたタスクを計画的にこなす', targetAnimalId: 'owl' },
      { id: '1c', text: '家族や親しい人とゆっくり過ごす', targetAnimalId: 'retriever' },
      { id: '1d', text: '誰にも邪魔されず一人で趣味に没頭', targetAnimalId: 'cat' },
    ],
  },
  {
    id: 2,
    text: '新しいプロジェクトが始まった！あなたの立ち位置は？',
    options: [
      { id: '2a', text: '全体の方向性を決めて指示を出す', targetAnimalId: 'lion' },
      { id: '2b', text: '面白そうなアイデアをどんどん出す', targetAnimalId: 'dolphin' },
      { id: '2c', text: '事務作業や調整でみんなを支える', targetAnimalId: 'owl' },
      { id: '2d', text: '自分の得意分野だけを黙々とこなす', targetAnimalId: 'cat' },
    ],
  },
  {
    id: 3,
    text: '友人が落ち込んでいる時、どう接する？',
    options: [
      { id: '3a', text: '「元気出せよ！」と外に連れ出す', targetAnimalId: 'lion' },
      { id: '3b', text: '楽しい話をして笑わせようとする', targetAnimalId: 'dolphin' },
      { id: '3c', text: '相手の話を最後までじっくり聞く', targetAnimalId: 'retriever' },
      { id: '3d', text: '相手が一人になりたいだろうと察して見守る', targetAnimalId: 'cat' },
    ],
  },
  {
    id: 4,
    text: 'レストランでメニューを決める時は？',
    options: [
      { id: '4a', text: '直感で即決する', targetAnimalId: 'lion' },
      { id: '4b', text: 'その日の気分で「おすすめ」を聞く', targetAnimalId: 'dolphin' },
      { id: '4c', text: 'みんなが何を頼むか見てから決める', targetAnimalId: 'retriever' },
      { id: '4d', text: '自分の「いつもの」を迷わず選ぶ', targetAnimalId: 'cat' },
    ],
  },
  {
    id: 5,
    text: 'トラブルが発生！あなたの反応は？',
    options: [
      { id: '5a', text: '即座に解決策を考えて行動する', targetAnimalId: 'lion' },
      { id: '5b', text: '「なんとかなる！」と前向きに考える', targetAnimalId: 'dolphin' },
      { id: '5c', text: '周囲の意見を聞いてから慎重に動く', targetAnimalId: 'retriever' },
      { id: '5d', text: '原因を冷静に分析して最短ルートを探る', targetAnimalId: 'owl' },
    ],
  },
  {
    id: 6,
    text: '人からどう思われることが多い？',
    options: [
      { id: '6a', text: '「頼りになる兄貴・姉貴分」', targetAnimalId: 'lion' },
      { id: '6b', text: '「一緒にいると楽しい人」', targetAnimalId: 'dolphin' },
      { id: '6c', text: '「優しくて安心できる人」', targetAnimalId: 'retriever' },
      { id: '6d', text: '「何を考えているか読めない不思議な人」', targetAnimalId: 'cat' },
    ],
  },
  {
    id: 7,
    text: '買い物をする時のスタイルは？',
    options: [
      { id: '7a', text: '欲しいと思ったらその場で購入', targetAnimalId: 'lion' },
      { id: '7b', text: '流行のものや新しいものを好む', targetAnimalId: 'dolphin' },
      { id: '7c', text: '評判や口コミをしっかりチェックする', targetAnimalId: 'owl' },
      { id: '7d', text: '他人の評価は気にせず、自分が気に入ったものだけ', targetAnimalId: 'cat' },
    ],
  },
  {
    id: 8,
    text: '成功のために最も重要だと思うのは？',
    options: [
      { id: '8a', text: '強固な意志とリーダーシップ', targetAnimalId: 'lion' },
      { id: '8b', text: '人との繋がりと運', targetAnimalId: 'dolphin' },
      { id: '8c', text: 'コツコツとした継続と安定', targetAnimalId: 'retriever' },
      { id: '8d', text: '緻密な戦略と知識', targetAnimalId: 'owl' },
    ],
  },
];
