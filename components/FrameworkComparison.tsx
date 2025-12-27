
import { defineComponent, h } from 'vue';

interface Framework {
  name: string;
  stars: string;
  pros: string[];
  complexity: 'Low' | 'Medium' | 'High';
  target: string;
  color: string;
  icon: string;
  badge?: string;
}

const FRAMEWORKS: Framework[] = [
  {
    name: 'Vue.js',
    stars: '206k+',
    badge: 'Selected Choice',
    pros: ['HTMLを書く感覚で開発できる', '自動リアクティビティでバグが激減', '初学者が最も詰まりにくい'],
    complexity: 'Low',
    target: '「楽に」「速く」作りたい人',
    color: 'bg-emerald-500',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg'
  },
  {
    name: 'Svelte',
    stars: '77k+',
    pros: ['コード量がReactの約半分', 'コンパイル型で動作が最軽量', '独特なルールが少なく直感的'],
    complexity: 'Low',
    target: 'ミニマルな構成を好む人',
    color: 'bg-orange-500',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg'
  },
  {
    name: 'React',
    stars: '221k+',
    pros: ['業界標準で就職・採用に強い', '高機能な外部ライブラリが豊富', '大規模開発の知見が世界中に多い'],
    complexity: 'High',
    target: '複雑な制御を極めたい人',
    color: 'bg-sky-500',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
  }
];

// Cast to any to satisfy TSX compiler expecting React-compatible component types
export const FrameworkComparison = defineComponent({
  name: 'FrameworkComparison',
  setup() {
    return () => (
      /* Changed class to className to satisfy TS definitions */
      <div className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FRAMEWORKS.map((fw) => (
            <div key={fw.name} className={`relative bg-white rounded-3xl border-2 ${fw.badge ? 'border-emerald-200 ring-4 ring-emerald-50' : 'border-slate-100'} p-8 flex flex-col transition-all hover:shadow-xl`}>
              {fw.badge && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                  {fw.badge}
                </span>
              )}
              
              <div className="flex items-center space-x-4 mb-6">
                <img src={fw.icon} alt={fw.name} className="w-12 h-12" />
                <h3 className="text-2xl font-bold text-slate-900">{fw.name}</h3>
              </div>
              
              <div className="mb-6">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">おすすめの対象</div>
                <div className="text-sm font-semibold text-slate-700">{fw.target}</div>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {fw.pros.map((pro, i) => (
                  <li key={i} className="flex items-start text-sm text-slate-600">
                    <svg className="w-4 h-4 text-emerald-500 mr-2 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {pro}
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-slate-50">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-slate-400">学習・保守の難易度</span>
                  <span className={`text-[10px] font-black px-2 py-1 rounded-md ${
                    fw.complexity === 'High' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'
                  }`}>
                    {fw.complexity === 'High' ? '要注意 (罠が多い)' : '安心 (直感的)'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8">
          <h4 className="text-emerald-800 font-bold mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Vue.js 採用のメリット
          </h4>
          <p className="text-slate-600 text-sm leading-relaxed">
            Vue.js (v3) を採用したことで、複雑なライフサイクル管理から解放されます。TypeScript との相性も良く、静的解析によってバグを未然に防ぎながら、直感的なテンプレート記法で開発を進めることができます。
          </p>
        </div>
      </div>
    );
  }
}) as any;
