import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    サイト: [
      { label: "ホーム", href: "/" },
      { label: "グループ", href: "#groups" },
      { label: "ニュース", href: "#news" },
      { label: "ランキング", href: "#ranking" },
    ],
    情報: [
      { label: "このサイトについて", href: "#about" },
      { label: "プライバシーポリシー", href: "#" },
      { label: "お問い合わせ", href: "#" },
    ],
  };

  return (
    <footer className="mt-auto border-t border-white/10 bg-black/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* ブランド */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <span className="text-2xl font-extrabold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                K-POP
              </span>
              <span className="text-sm font-semibold text-white/60 tracking-widest uppercase">
                IDOL WORLD
              </span>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed">
              今話題のKPOPアイドルグループを一挙紹介。
              <br />
              最新情報・写真・プロフィールをお届けします。
            </p>
            {/* SNSアイコン */}
            <div className="flex items-center gap-3 mt-5">
              {["Twitter / X", "Instagram", "YouTube"].map((sns) => (
                <a
                  key={sns}
                  href="#"
                  aria-label={sns}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/40 hover:text-white hover:border-white/50 transition-colors duration-200 text-xs"
                >
                  {sns[0]}
                </a>
              ))}
            </div>
          </div>

          {/* リンク */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/50 hover:text-pink-300 transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ボトムバー */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © {currentYear} K-POP IDOL WORLD. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            画像の著作権は各アーティスト・所属事務所に帰属します。
          </p>
        </div>
      </div>
    </footer>
  );
}
