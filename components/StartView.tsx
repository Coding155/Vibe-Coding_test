import { defineComponent, h } from 'vue';
import { Button } from './ui/Button.tsx';
import { Sparkles, ArrowRight } from 'lucide-vue-next';

export const StartView = defineComponent({
  name: 'StartView',
  props: {
    onStart: {
      type: Function as any,
      required: true,
    },
  },
  setup(props) {
    return () => h('div', { class: 'text-center space-y-8 animate-in fade-in zoom-in duration-700' }, [
      // アイコンエリア
      h('div', { class: 'relative inline-block' }, [
        h('div', { class: 'text-7xl mb-2 relative z-10' }, '🦁'),
        h('div', { class: 'absolute -top-2 -right-2 text-4xl animate-bounce' }, '✨'),
        h('div', { class: 'absolute -bottom-1 -left-3 text-3xl opacity-50' }, '🐬'),
        h('div', { class: 'absolute top-1/2 -right-8 text-3xl opacity-50 rotate-12' }, '🦉')
      ]),

      // テキストエリア
      h('div', { class: 'space-y-4' }, [
        h('div', { class: 'inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider' }, [
          h(Sparkles, { class: 'w-3 h-3' }),
          h('span', 'AI Personality Analysis')
        ]),
        h('h2', { class: 'text-3xl font-black text-slate-800 tracking-tight' }, [
          '本当の自分を', h('br'), '見つけにいこう'
        ]),
        h('p', { class: 'text-slate-500 text-sm leading-relaxed max-w-[280px] mx-auto' }, 
          'わずか8つの質問で、あなたの本質を最も近い動物タイプで解き明かします。'
        )
      ]),

      // ボタンエリア
      h('div', { class: 'pt-4' }, [
        h(Button, {
          onClick: props.onStart,
          class: 'w-full py-7 text-lg font-bold rounded-2xl shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transition-all active:scale-95 flex items-center justify-center space-x-2'
        }, () => [
          h('span', '診断をはじめる'),
          h(ArrowRight, { class: 'w-5 h-5' })
        ]),
        h('p', { class: 'mt-4 text-[10px] text-slate-400 font-medium' }, '所要時間：約1分')
      ])
    ]);
  }
});
