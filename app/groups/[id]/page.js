import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getGroupById, getAllGroupIds } from "@/lib/groupsData";

export async function generateStaticParams() {
  const ids = getAllGroupIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const group = getGroupById(id);
  if (!group) return { title: "Not Found" };
  return {
    title: `${group.name} | K-POP IDOL WORLD`,
    description: group.description,
  };
}

export default async function GroupDetailPage({ params }) {
  const { id } = await params;
  const group = getGroupById(id);
  if (!group) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* ヒーローバナー */}
        <section className="relative h-72 sm:h-96 overflow-hidden">
          <Image
            src={group.image}
            alt={group.name}
            fill
            priority
            className="object-cover object-top"
            sizes="100vw"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${group.color}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/30 to-transparent" />

          {/* 戻るボタン */}
          <div className="absolute top-6 left-4 sm:left-8 z-10">
            <Link
              href="/#groups"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              グループ一覧へ
            </Link>
          </div>

          {/* グループ名 */}
          <div className="absolute bottom-8 left-4 sm:left-10">
            <span className={`text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full border ${group.accentTag} bg-white/5 backdrop-blur-sm mb-3 inline-block`}>
              {group.genre} · {group.agency}
            </span>
            <h1 className="text-5xl sm:text-7xl font-black text-white leading-none">
              {group.name}
            </h1>
            <p className={`text-xl sm:text-2xl font-bold mt-1 ${group.accent}`}>
              {group.nameKr}
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          {/* 基本情報 */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* グループ概要 */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold text-white">グループ概要</h2>
              <p className="text-white/70 leading-relaxed text-base">
                {group.longDescription}
              </p>

              {/* 実績 */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">主な実績</h3>
                <ul className="space-y-2">
                  {group.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-white/60">
                      <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${group.accentBg} border ${group.accentBorder}`} />
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* プロフィールカード */}
            <div className={`rounded-2xl border ${group.accentBorder} ${group.accentBg} backdrop-blur-sm p-6 space-y-4 h-fit`}>
              <h3 className="text-lg font-bold text-white">プロフィール</h3>
              <dl className="space-y-3 text-sm">
                {[
                  { label: "グループ名", value: group.name },
                  { label: "韓国語名", value: group.nameKr },
                  { label: "ジャンル", value: group.genre },
                  { label: "デビュー", value: group.debut },
                  { label: "メンバー数", value: `${group.members_count}名` },
                  { label: "所属事務所", value: group.agency },
                  { label: "ファンダム", value: group.fandom },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between gap-4">
                    <dt className="text-white/40 flex-shrink-0">{item.label}</dt>
                    <dd className="text-white/80 text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>

              {/* SNSリンク */}
              <div className="pt-2 border-t border-white/10">
                <p className="text-xs text-white/30 mb-3 tracking-widest uppercase">Official SNS</p>
                <div className="flex gap-2">
                  {Object.entries(group.sns).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-1 py-2 rounded-lg border ${group.accentBorder} text-xs text-center ${group.accent} hover:bg-white/10 transition-colors duration-200 capitalize`}
                    >
                      {platform}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* メンバー一覧 */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-black text-white">
                メンバー
                <span className={`text-lg font-normal ml-3 ${group.accent}`}>
                  {group.members_count}名
                </span>
              </h2>
              <div className={`flex-1 h-px bg-gradient-to-r ${group.gradient} opacity-50`} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
              {group.members.map((member) => (
                <MemberCard key={member.id} member={member} group={group} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function MemberCard({ member, group }) {
  return (
    <div className={`group relative rounded-2xl overflow-hidden border ${group.accentBorder} bg-gray-900/60 hover:bg-gray-800/80 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl`}>
      {/* 写真 */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/10 to-transparent" />

        {/* ポジションバッジ */}
        <div className="absolute top-2 left-2">
          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${group.accentTag} bg-black/50 backdrop-blur-sm leading-tight`}>
            {member.role.split("・")[0]}
          </span>
        </div>
      </div>

      {/* テキスト */}
      <div className="p-3">
        <h3 className="text-sm font-bold text-white leading-tight">{member.name}</h3>
        <p className={`text-xs mt-0.5 ${group.accent}`}>{member.nameKr}</p>
        <p className="text-xs text-white/40 mt-1 leading-tight">{member.birthday}</p>

        {/* ホバー時の詳細 */}
        <div className="mt-2 overflow-hidden max-h-0 group-hover:max-h-24 transition-all duration-300">
          <p className="text-xs text-white/50 leading-relaxed line-clamp-3">
            {member.description}
          </p>
          {member.solo !== "-" && (
            <p className={`text-xs mt-1 ${group.accent}`}>
              ソロ: {member.solo}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
