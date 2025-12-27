import { defineComponent, h, PropType } from 'vue';
import { Button } from './ui/Button.tsx';
import { Question, AnimalId } from '../types.ts';

/**
 * クイズの質問を表示するコンポーネント
 */
export const QuestionView = defineComponent({
  name: 'QuestionView',
  props: {
    question: {
      type: Object as PropType<Question>,
      required: true,
    },
    currentIndex: {
      type: Number,
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    onSelect: {
      type: Function as PropType<(targetId: AnimalId) => void>,
      required: true,
    },
  },
  setup(props) {
    return () => {
      const progress = ((props.currentIndex + 1) / props.totalQuestions) * 100;

      return h('div', { class: 'space-y-8 animate-in slide-in-from-right-4 fade-in duration-500' }, [
        // ヘッダー：進捗表示
        h('div', { class: 'space-y-3' }, [
          h('div', { class: 'flex justify-between items-end' }, [
            h('div', { class: 'space-y-1' }, [
              h('p', { class: 'text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em]' }, 'Progress'),
              h('p', { class: 'text-lg font-black text-slate-800' }, [
                h('span', { class: 'text-emerald-500' }, props.currentIndex + 1),
                h('span', { class: 'text-slate-300 mx-1' }, '/'),
                h('span', { class: 'text-slate-300' }, props.totalQuestions)
              ])
            ]),
            h('span', { class: 'text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md' }, `${Math.round(progress)}% Complete`)
          ]),
          // プログレスバー
          h('div', { class: 'h-2 w-full bg-slate-100 rounded-full overflow-hidden p-[2px]' }, [
            h('div', { 
              class: 'h-full bg-emerald-500 rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(16,185,129,0.3)]',
              style: { width: `${progress}%` }
            })
          ])
        ]),

        // 質問本文
        h('div', { class: 'py-2' }, [
          h('h2', { class: 'text-2xl font-bold text-slate-800 leading-tight tracking-tight' }, props.question.text),
        ]),

        // 選択肢
        h('div', { class: 'grid gap-3' }, props.question.options.map((opt) => 
          h(Button, {
            key: opt.id,
            variant: 'outline',
            className: 'justify-start h-auto py-5 px-6 text-left whitespace-normal border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/50 rounded-2xl group transition-all duration-200 hover:translate-x-1 active:scale-[0.98]',
            onClick: () => props.onSelect(opt.targetAnimalId)
          }, () => h('div', { class: 'flex items-center space-x-4 w-full' }, [
            h('div', { class: 'w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:bg-white group-hover:text-emerald-500 transition-colors shrink-0' }, 
              opt.id.slice(-1).toUpperCase()
            ),
            h('span', { class: 'font-semibold text-slate-600 group-hover:text-emerald-800 transition-colors' }, opt.text)
          ]))
        ))
      ]);
    };
  }
}) as any;
