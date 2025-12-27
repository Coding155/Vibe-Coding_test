
import { defineComponent, h } from 'vue';

// Cast to any to satisfy TSX compiler expecting React-compatible component types
export const Hero = defineComponent({
  name: 'Hero',
  setup() {
    return () => (
      /* Changed class to className to satisfy TS definitions */
      <section className="relative overflow-hidden pt-20 pb-12 md:pt-32 md:pb-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-50 rounded-full blur-[120px] opacity-40"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-indigo-50 rounded-full blur-[100px] opacity-40"></div>
        </div>

        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider mb-6">
            <span>Built with Vue 3 + Vite</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Vue.js で実現する<br />
            <span className="text-emerald-600">最高の開発体験</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-8 leading-relaxed">
            Reactで感じた複雑さを解消。ブラウザ完結、スマホ対応、そして何より「直感的」であること。Vue 3 は現実的なアプリ開発の正解です。
          </p>
        </div>
      </section>
    );
  }
}) as any;
