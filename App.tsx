import { defineComponent, h, onMounted } from 'vue';
import { useQuiz } from './composables/useQuiz';
import { runQuizLogicTests } from './tests/quizLogic.test';
import { runUseQuizTests } from './tests/useQuiz.test';
import { StartView } from './components/StartView.tsx';
import { QuestionView } from './components/QuestionView.tsx';
import { ResultView } from './components/ResultView.tsx';

export default defineComponent({
  name: 'App',
  setup() {
    const { state, startQuiz, currentQuestion, answerQuestion, resultAnimal, totalQuestions } = useQuiz();

    onMounted(() => {
      console.log('--- Running Diagnostics ---');
      runQuizLogicTests();
      runUseQuizTests();
    });

    /**
     * 再診断の処理（ページリロードまたは状態リセット）
     */
    const handleRestart = () => {
      // 簡易的にリロードでリセット
      window.location.reload();
    };

    return () => h('div', { 
      class: 'min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans text-slate-900' 
    }, [
      h('main', { 
        class: 'w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-10 border border-white relative overflow-hidden' 
      }, [
        // 背景装飾
        h('div', { class: 'absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50' }),
        
        h('div', { class: 'relative z-10' }, [
          // 1. スタート画面
          state.currentQuestionIndex === -1 ? h(StartView, { onStart: startQuiz }) : null,

          // 2. 質問回答中
          (state.currentQuestionIndex >= 0 && !state.isCompleted && currentQuestion.value) ? h(QuestionView, {
            question: currentQuestion.value,
            currentIndex: state.currentQuestionIndex,
            totalQuestions: totalQuestions,
            onSelect: answerQuestion
          }) : null,

          // 3. 結果表示
          (state.isCompleted && resultAnimal.value) ? h(ResultView, {
            animal: resultAnimal.value,
            onRestart: handleRestart
          }) : null
        ])
      ]),
      h('footer', { class: 'mt-8 flex flex-col items-center' }, [
        h('div', { class: 'text-slate-300 text-[10px] font-bold uppercase tracking-widest' }, 'Animal Type Diagnostic v1.0')
      ])
    ]);
  }
});
