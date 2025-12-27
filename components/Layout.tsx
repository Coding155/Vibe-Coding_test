
import { defineComponent, h } from 'vue';
import { Header } from './Header';

// Cast to any to satisfy TSX compiler expecting React-compatible component types
export const Layout = defineComponent({
  name: 'Layout',
  setup(_, { slots }) {
    return () => (
      /* Changed class to className to satisfy TS definitions */
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {/* Cast Vue slots to any to satisfy ReactNode type expectations in this environment */}
          {(slots.default?.() as any)}
        </main>
        <footer className="bg-slate-900 text-white py-8 border-t border-slate-800">
          <div className="container mx-auto px-4 text-center">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Vue 3 Pragmatic Selection. Built with Gemini AI.
            </p>
          </div>
        </footer>
      </div>
    );
  }
}) as any;
