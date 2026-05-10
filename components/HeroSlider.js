"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const idols = [
  {
    id: 1,
    name: "BIGBANG",
    nameKr: "빅뱅",
    genre: "ボーイズグループ",
    agency: "YG Entertainment",
    image: "/images/bigbang.jpg",
    color: "from-yellow-900/80 via-amber-900/60 to-transparent",
    accent: "text-yellow-300",
  },
  {
    id: 2,
    name: "BTS",
    nameKr: "방탄소년단",
    genre: "ボーイズグループ",
    agency: "HYBE",
    image: "/images/bts.jpg",
    color: "from-purple-900/80 via-indigo-900/60 to-transparent",
    accent: "text-purple-300",
  },
  {
    id: 3,
    name: "BLACKPINK",
    nameKr: "블랙핑크",
    genre: "ガールズグループ",
    agency: "YG Entertainment",
    image: "/images/blackpink.jpg",
    color: "from-pink-900/80 via-rose-900/60 to-transparent",
    accent: "text-pink-300",
  },
  {
    id: 4,
    name: "NewJeans",
    nameKr: "뉴진스",
    genre: "ガールズグループ",
    agency: "ADOR",
    image: "/images/newjeans.jpg",
    color: "from-sky-900/80 via-blue-900/60 to-transparent",
    accent: "text-sky-300",
  },
  {
    id: 5,
    name: "TWICE",
    nameKr: "트와이스",
    genre: "ガールズグループ",
    agency: "JYP Entertainment",
    image: "/images/twice.jpg",
    color: "from-orange-900/80 via-amber-900/60 to-transparent",
    accent: "text-orange-300",
  },
  {
    id: 6,
    name: "SEVENTEEN",
    nameKr: "세븐틴",
    genre: "ボーイズグループ",
    agency: "PLEDIS / HYBE",
    image: "/images/seventeen.jpg",
    color: "from-teal-900/80 via-emerald-900/60 to-transparent",
    accent: "text-teal-300",
  },
  {
    id: 7,
    name: "aespa",
    nameKr: "에스파",
    genre: "ガールズグループ",
    agency: "SM Entertainment",
    image: "/images/aespa.jpg",
    color: "from-violet-900/80 via-fuchsia-900/60 to-transparent",
    accent: "text-violet-300",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback(
    (index) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 600);
    },
    [isAnimating]
  );

  const next = useCallback(() => {
    goTo((current + 1) % idols.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + idols.length) % idols.length);
  }, [current, goTo]);

  // 自動スライド（5秒ごと）
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const idol = idols[current];

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* 背景グラデーション（常時表示） */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-purple-950 to-pink-950" />

      {/* スライド画像 */}
      {idols.map((item, i) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            priority={i === 0}
            className="object-cover object-top"
            sizes="100vw"
          />
          {/* オーバーレイグラデーション */}
          <div
            className={`absolute inset-0 bg-gradient-to-r ${item.color}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
        </div>
      ))}

      {/* テキストコンテンツ */}
      <div className="relative z-10 flex flex-col justify-end h-full max-w-7xl mx-auto px-6 sm:px-10 pb-28 sm:pb-32">
        {/* バッジ */}
        <div
          key={`badge-${current}`}
          className="mb-4 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-white/20 bg-white/10 backdrop-blur-sm ${idol.accent}`}
          >
            {idol.genre} · {idol.agency}
          </span>
        </div>

        {/* グループ名 */}
        <h1
          key={`title-${current}`}
          className="text-6xl sm:text-8xl font-black tracking-tight leading-none mb-2 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="bg-gradient-to-r from-white via-white/90 to-white/60 bg-clip-text text-transparent">
            {idol.name}
          </span>
        </h1>

        {/* 韓国語名 */}
        <p
          key={`kr-${current}`}
          className={`text-2xl sm:text-3xl font-bold mb-6 animate-fade-in-up ${idol.accent}`}
          style={{ animationDelay: "0.3s" }}
        >
          {idol.nameKr}
        </p>

        {/* ドットインジケーター */}
        <div className="flex items-center gap-2 mt-2">
          {idols.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`スライド ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? "w-8 h-2 bg-white"
                  : "w-2 h-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      {/* 左右矢印ボタン */}
      <button
        onClick={prev}
        aria-label="前のスライド"
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors duration-200"
      >
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button
        onClick={next}
        aria-label="次のスライド"
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors duration-200"
      >
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* スクロールダウン */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-xs text-white/40 tracking-widest uppercase">
          Scroll
        </span>
        <svg
          className="w-4 h-4 text-white/40"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}
