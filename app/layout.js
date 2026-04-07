import './globals.css';

export const metadata = {
  title: 'MeloAI 美樂AI — 用 AI 創作，讓世界聽見你',
  description: 'AI 創作者社群平台：分享音樂與影片作品、賺取積分、使用 AI 生成工具創作。加入 MeloAI，讓你的創意被世界看見。',
  keywords: 'AI音樂, AI影片, 創作平台, Suno, 音樂生成, 影片生成, 創作者社群',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-TW">
      <body>
        {children}
      </body>
    </html>
  );
}
