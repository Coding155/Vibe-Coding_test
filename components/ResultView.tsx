import { defineComponent, h, PropType, ref } from 'vue';
import { Button } from './ui/Button.tsx';
import { Animal } from '../types.ts';
import { Share2, RefreshCw, Check, Trophy } from 'lucide-vue-next';

/**
 * 診断結果を表示するコンポーネント
 */
export const ResultView = defineComponent({
  name: 'ResultView',
  props: {
    animal: {
      type: Object as PropType<Animal>,
      required: true,
    },
    onRestart: {
      type: Function as PropType<() => void>,
      required: true,
    },
  },
  setup(props) {
    const copied = ref(false);

    // 動物IDに対応する絵文字のマップ
    const animalEmojis: Record<string, string> = {
      lion: '🦁',
      dolphin: '🐬',
      owl: '🦉',
      retriever: '🐕',
      cat: '🐈',
    };

    /**
     * 結果をクリップボードにコピー
     */
    const copyToClipboard = async () => {
      const text = `【動物タイプ診断結果】\nあなたのタイプは「${props.animal.name}」でした！\n${props.animal.catchphrase}\n#動物タイプ診断 #性格診断`;
      try {
        await navigator.clipboard.writeText(text);
        copied.value = true;
        setTimeout(() => (copied.value = false), 2000);
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    };

    return () => h('div', { class: 'text-center space-y-8 animate-in fade-in zoom-in duration-1000' }, [
      // 祝福のバッジ
      h('div', { class: 'flex justify-center' }, [
        h('div', { class: 'inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-[0.2em]' }, [
          h(Trophy, { class: 'w-3 h-3' }),
          h('span', 'Analysis Complete')
        ])
      ]),

      // メインビジュアル（巨大絵文字）
      h('div', { class: 'relative py-4' }, [
        h('div', { class: 'text-8xl animate-bounce duration-[2000ms] relative z-10' }, animalEmojis[props.animal.id] || '✨'),
        h('div', { class: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-emerald-100 rounded-full blur-2xl opacity-60' })
      ]),

      // テキストエリア
      h('div', { class: 'space-y-3' }, [
        h('div', { class: 'space-y-1' }, [
          h('p', { class: 'text-sm font-bold text-emerald-600' }, 'あなたの動物タイプは...'),
          h('h2', { class: 'text-4xl font-black text-slate-900 tracking-tighter' }, props.animal.name)
        ]),
        h('p', { class: 'text-slate-500 font-bold italic' }, `“ ${props.animal.catchphrase} ”`)
      ]),

      // 詳細説明カード
      h('div', { class: 'bg-slate-50 border border-slate-100 p-6 rounded-[2rem] text-slate-600 text-sm leading-relaxed text-left shadow-inner relative overflow-hidden' }, [
        h('div', { class: 'absolute top-0 left-0 w-1 h-full bg-emerald-500/20' }),
        props.animal.description
      ]),

      // アクションボタン
      h('div', { class: 'grid gap-3 pt-4' }, [
        // シェア（コピー）ボタン
        h(Button, {
          onClick: copyToClipboard,
          className: 'w-full py-7 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center space-x-2'
        }, () => [
          copied.value ? h(Check, { class: 'w-5 h-5 text-emerald-400' }) : h(Share2, { class: 'w-5 h-5' }),
          h('span', copied.value ? 'コピーしました！' : '結果をコピーしてシェア')
        ]),
        
        // リスタートボタン
        h(Button, {
          onClick: props.onRestart,
          variant: 'outline',
          className: 'w-full py-5 rounded-2xl border-slate-200 text-slate-400 font-bold hover:bg-slate-50 flex items-center justify-center space-x-2'
        }, () => [
          h(RefreshCw, { class: 'w-4 h-4' }),
          h('span', 'もう一度診断する')
        ])
      ])
    ]);
  }
}) as any;
