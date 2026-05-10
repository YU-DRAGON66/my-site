import Image from "next/image";
import Link from "next/link";
import { groups } from "@/lib/groupsData";

export default function GroupsSection() {
  return (
    <section id="groups" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* セクションヘッダー */}
      <div className="text-center mb-14">
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-pink-400 mb-3">
          Featured Groups
        </p>
        <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
          注目の
          <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            {" "}
            KPOPグループ
          </span>
        </h2>
        <p className="text-white/50 text-base max-w-xl mx-auto">
          今世界で最も話題のKPOPアイドルグループをピックアップ。グループ名をクリックして詳細を見る。
        </p>
      </div>

      {/* グリッド */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <Link
            key={group.id}
            href={`/groups/${group.id}`}
            className={`group relative rounded-2xl overflow-hidden border ${group.accentBorder} bg-gradient-to-br ${group.gradient} backdrop-blur-sm hover:scale-[1.02] transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-black/40`}
          >
            {/* 画像 */}
            <div className="relative h-52 overflow-hidden">
              <Image
                src={group.image}
                alt={group.name}
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent" />

              {/* 詳細を見るオーバーレイ */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 backdrop-blur-[2px]">
                <span className="px-5 py-2 rounded-full bg-white/20 border border-white/40 text-white text-sm font-semibold backdrop-blur-sm">
                  詳細を見る →
                </span>
              </div>
            </div>

            {/* テキスト */}
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-xl font-black text-white">{group.name}</h3>
                  <p className="text-sm text-white/50">{group.nameKr}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full border ${group.accentTag} bg-white/5`}
                >
                  {group.genre}
                </span>
              </div>

              <p className="text-sm text-white/60 leading-relaxed mb-4">
                {group.description}
              </p>

              {/* メタ情報 */}
              <div className="flex items-center gap-4 text-xs text-white/40">
                <span>デビュー {group.debut.split("年")[0]}年</span>
                <span>·</span>
                <span>{group.members_count}名</span>
                <span>·</span>
                <span>{group.agency}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
