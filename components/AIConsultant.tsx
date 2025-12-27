
import { defineComponent, h, ref } from 'vue';
import { generateAIContent } from '../services/gemini';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { Badge } from './ui/Badge';
import { Textarea } from './ui/Textarea';
import { Label } from './ui/Label';
import { BrainCircuit, Send, Sparkles, AlertCircle } from 'lucide-vue-next';

export const AIConsultant = defineComponent({
  name: 'AIConsultant',
  setup() {
    const prompt = ref('');
    const result = ref('');
    const loading = ref(false);

    const handleConsult = async () => {
      if (!prompt.value.trim()) return;
      loading.value = true;
      result.value = '';
      try {
        const systemPrompt = `
          あなたはシニアフロントエンドエンジニアです。
          ユーザーは Vue.js (v3 + Vite) を使いつつ、UIライブラリとして「Shadcn Vue」「PrimeVue」「Naive UI」のいずれかを選ぼうとしています。
          
          【今回の相談の焦点】
          ユーザーは「エラーが起きた時にメンテナンスしやすいのはどれか？」を最も気にしています。
          
          【回答のガイドライン】
          - Shadcn Vue の「コード所有型」がいかにデバッグを透明にし、修正を容易にするかを具体的に説明してください。
          - 対照的に、PrimeVue などの「パッケージ型」が抱える「ブラックボックス問題（ライブラリの中身が追えないリスク）」に言及してください。
        `;
        const response = await generateAIContent(prompt.value, systemPrompt);
        result.value = response;
      } catch (error) {
        result.value = '申し訳ありません。回答の生成中にエラーが発生しました。';
      } finally {
        loading.value = false;
      }
    };

    return () => (
      <section className="py-12">
        <Card className="max-w-4xl mx-auto border-2 shadow-2xl overflow-hidden">
          <CardHeader className="bg-slate-900 text-white p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
            <div className="flex justify-center mb-6 relative z-10">
              <div className="p-4 bg-emerald-500/20 rounded-2xl backdrop-blur-md">
                <BrainCircuit className="w-10 h-10 text-emerald-400" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold mb-4 relative z-10 text-white">AI メンテナンス性診断</CardTitle>
            <CardDescription className="text-slate-400 text-lg relative z-10">
              大規模開発や長期運用で「詰まない」ための戦略をAIが提案します。
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 md:p-12 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Label className="text-slate-700">相談内容を入力</Label>
                <Sparkles className="w-3 h-3 text-emerald-500" />
              </div>
              <Textarea
                v-model={prompt.value}
                placeholder="例: デザインをAIに丸投げして、生成されたコードをそのまま貼り付けて動かしたい場合、どのライブラリが最適ですか？"
                className="min-h-[140px] text-base leading-relaxed"
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleConsult}
                  disabled={loading.value || !prompt.value}
                  className="w-full md:w-auto font-bold px-8 h-12 shadow-lg hover:shadow-emerald-500/20 transition-all"
                >
                  {loading.value ? (
                    <span className="flex items-center space-x-2">
                      <div className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full"></div>
                      <span>思考中...</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-2">
                      <Send className="w-4 h-4" />
                      <span>専門家のアドバイスを受ける</span>
                    </span>
                  )}
                </Button>
              </div>
            </div>

            {result.value && (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-left animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-inner">
                <div className="flex items-center space-x-2 mb-6">
                  <Badge variant="secondary" className="px-3 py-1 flex items-center space-x-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>Expert Perspective</span>
                  </Badge>
                </div>
                <div className="prose max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap text-base font-medium">
                  {result.value}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    );
  }
}) as any;
