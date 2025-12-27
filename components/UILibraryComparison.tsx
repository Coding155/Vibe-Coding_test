
import { defineComponent, h } from 'vue';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';
import { CheckCircle2, ShieldCheck, Cpu, ExternalLink, Zap } from 'lucide-vue-next';

interface UILibrary {
  name: string;
  tagline: string;
  maintenanceNote: string;
  debugEase: number; // 1-5
  strengths: string[];
  isRecommended: boolean;
  link: string;
}

const LIBRARIES: UILibrary[] = [
  {
    name: 'Shadcn Vue',
    tagline: 'ソースコードを「所有」するスタイル',
    maintenanceNote: 'ソースが手元にあるため、バグ修正や微調整が自分ですぐに完結します。',
    debugEase: 5,
    strengths: ['Tailwindクラスを直接いじれる', '不要な機能が含まれず軽量', 'AIにコードを渡して修正させやすい'],
    isRecommended: true,
    link: 'https://www.shadcn-vue.com/'
  },
  {
    name: 'PrimeVue',
    tagline: '完成されたパーツを「借りる」スタイル',
    maintenanceNote: '高機能ですが、内部でエラーが起きるとライブラリの更新を待つ必要があります。',
    debugEase: 3,
    strengths: ['圧倒的なパーツ数で開発不要', '安定した品質（テスト済み）', 'ドキュメントが非常に充実'],
    isRecommended: false,
    link: 'https://primevue.org/'
  },
  {
    name: 'Naive UI',
    tagline: '厳格な型定義に従うスタイル',
    maintenanceNote: '型定義が強固なため、コンパイルエラーで多くのミスに気づけます。',
    debugEase: 4,
    strengths: ['TSの型補完が最強', '設定のみでスタイル変更可能', 'ダークモードが非常に安定'],
    isRecommended: false,
    link: 'https://www.naiveui.com/'
  }
];

export const UILibraryComparison = defineComponent({
  name: 'UILibraryComparison',
  setup() {
    return () => (
      <div className="space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <Badge variant="outline" className="mb-4 py-1 px-4 border-emerald-200 text-emerald-700 bg-emerald-50">
            Professional Selection
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">エラー時に詰まらない UI 選定</h2>
          <p className="text-slate-600 text-lg">
            開発効率を最大化し、メンテナンスコストを最小限に抑えるための比較。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {LIBRARIES.map((lib) => (
            <Card key={lib.name} className={cn(
              "flex flex-col relative transition-all duration-500 hover:shadow-2xl border-2 group",
              lib.isRecommended ? "border-primary/50 shadow-emerald-500/10" : "border-slate-100 bg-slate-50/50"
            )}>
              {lib.isRecommended && (
                <Badge className="absolute -top-3 right-6 px-4 py-1 shadow-lg bg-emerald-600 flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Recommend</span>
                </Badge>
              )}
              
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold flex items-center space-x-2">
                  <span>{lib.name}</span>
                  {lib.isRecommended && <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />}
                </CardTitle>
                <CardDescription className="font-semibold text-primary/80">
                  {lib.tagline}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-grow space-y-6">
                <div className="bg-white/50 border border-slate-100 rounded-xl p-5 space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Cpu className="w-3 h-3" />
                      <span>Debug Efficiency</span>
                    </span>
                    <span className="text-slate-900">{lib.debugEase} / 5</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full transition-all duration-700 delay-300", lib.isRecommended ? "bg-emerald-500" : "bg-slate-300")} 
                      style={{ width: `${(lib.debugEase / 5) * 100}%` }}
                    />
                  </div>
                  <p className="text-[12px] text-slate-500 leading-relaxed italic">
                    "{lib.maintenanceNote}"
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Key Advantages</div>
                  <ul className="space-y-3">
                    {lib.strengths.map((s, i) => (
                      <li key={i} className="flex items-start text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0 mt-0.5" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter className="pt-2">
                <Button 
                  variant={lib.isRecommended ? "default" : "outline"} 
                  className={cn(
                    "w-full font-bold h-11 flex items-center space-x-2",
                    lib.isRecommended ? "shadow-md" : ""
                  )}
                  onClick={() => window.open(lib.link, '_blank')}
                >
                  <span>ドキュメント</span>
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }
}) as any;
