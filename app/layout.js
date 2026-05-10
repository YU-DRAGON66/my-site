import "./globals.css";

export const metadata = {
  title: "K-POP IDOL WORLD | 旬のKPOPアイドルまとめ",
  description: "今話題のKPOPアイドルグループを一挙紹介！最新情報・写真・プロフィールをお届けします。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col bg-gray-950 text-white">
        {children}
      </body>
    </html>
  );
}
