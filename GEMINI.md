# Project Memory: Technical Selection & Rationale

## 4. Current Project: 動物タイプ診断アプリ
- **ステータス**: 🎉 **完了 (Fully Functional)**
- **最終更新**: フェーズ5完了（ResultViewの実装とコピー機能の統合）。

## 5. Development Process & Rules
1. **コンポーネント分離**: `App.tsx` (Root), `StartView`, `QuestionView`, `ResultView` の4層構造に整理。
2. **デザインシステム**: Emerald & Slate。清潔感、信頼感、遊び心を両立。
3. **UX**: `lucide-vue-next` によるアイコン演出と、`navigator.clipboard` による利便性向上。
4. **技術選定**: Vue 3 + `h` 関数。JSXのコンパイル環境に依存しない堅牢なレンダリング手法を採用。
