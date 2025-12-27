import { createApp, h } from 'vue';
import App from './App.tsx';

/**
 * アプリケーションの起動処理
 * index.html の #root に Vue インスタンスをマウントします
 */
const mountApp = () => {
  const rootElement = document.getElementById('root');
  if (rootElement) {
    const app = createApp(App);
    app.mount('#root');
  } else {
    // 起動失敗時のフォールバック
    console.error("Mount target #root not found.");
  }
};

// DOMが準備できてから実行
if (document.readyState === 'complete') {
  mountApp();
} else {
  window.addEventListener('DOMContentLoaded', mountApp);
}
