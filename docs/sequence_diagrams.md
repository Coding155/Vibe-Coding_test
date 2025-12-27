# 動作フロー図（シーケンス図）：動物タイプ診断アプリ

このドキュメントでは、ユーザーの操作に合わせてアプリがどのように動くかを、時系列の図（シーケンス図）で説明します。

## 1. 診断をはじめる時の流れ
ユーザーが「診断をはじめる」ボタンを押してから、最初の質問が出るまでの動きです。

```mermaid
sequenceDiagram
    actor User as ユーザー
    participant UI as 画面 (App.tsx)
    participant State as 内部データ (Progress)

    User->>UI: 「診断をはじめる」をクリック
    UI->>State: スコアをすべて 0 にリセット
    UI->>State: 質問番号を「1」にセット
    State-->>UI: 準備完了
    UI->>User: 第1問目を表示（フェードイン）
```
**解説:** ボタンを押すと、まず過去のデータが消去され、真っさらな状態で1問目が始まります。

---

## 2. 質問に答える時の流れ
ユーザーが選択肢を選んだ瞬間の動きです。このアプリは「自動遷移」するため、裏側で素早く処理が行われます。

```mermaid
sequenceDiagram
    actor User as ユーザー
    participant UI as 画面 (QuestionView)
    participant State as 内部データ (Progress)

    User->>UI: 選択肢（例：A）をクリック
    UI->>State: 選んだ選択肢に紐づく動物に「+1点」加算
    UI->>State: 質問番号を「次」へ進める
    State-->>UI: 更新後の質問と進捗率
    UI->>User: スムーズなアニメーションで次の質問を表示
```
**解説:** ユーザーがクリックした瞬間、点数が計算され、間髪入れずに次の質問が画面に滑り込んできます。

---

## 3. 全問回答し、結果を出す時の流れ
最後の質問に答え終わった後、どのようにして「あなたにぴったりの動物」が決まるかの流れです。

```mermaid
sequenceDiagram
    participant UI as 画面 (QuestionView)
    participant Logic as 判定ロジック
    participant Result as 結果画面 (ResultView)

    UI->>Logic: 全8問の回答スコアを渡す
    Note over Logic: スコアを比較<br/>(同点なら優先順位を適用)
    Logic->>Result: 最も点数が高い「動物タイプ」を決定
    Result->>Result: 動物の画像・説明文を読み込み
    UI->>Result: 結果画面へ切り替え
```
**解説:** すべての回答が終わると、アプリは集計した点数を瞬時に見比べます。もし点数が同じだった場合は、あらかじめ決めておいた優先順位を使って、必ず1つの動物が選ばれるようになっています。
