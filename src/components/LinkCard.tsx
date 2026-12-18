import type { LinkItem } from "@/data/profile";

const cardClass =
  // 글래스모피즘: 반투명 흰 배경 + 배경 흐림 + 얇은 밝은 테두리
  "flex w-full items-center gap-3 rounded-3xl border border-white/70 bg-white/45 px-6 py-[18px] text-[15px] font-semibold tracking-tight shadow-[0_8px_28px_-14px_rgba(120,70,40,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_28px_-14px_rgba(0,0,0,0.6)]";

export default function LinkCard({ link }: { link: LinkItem }) {
  const content = (
    <>
      {link.icon && <span className="text-lg" aria-hidden>{link.icon}</span>}
      <span className="flex-1 text-center">
        {link.title}
        {!link.url && <span className="ml-2 text-xs font-normal text-stone-400 dark:text-stone-500">(준비 중)</span>}
      </span>
      {/* 아이콘 자리와 균형을 맞추기 위한 빈 칸 */}
      {link.icon && <span className="w-[1.125rem]" aria-hidden />}
    </>
  );

  // 주소가 아직 없으면 누를 수 없는 카드로 보여 줌
  if (!link.url) {
    return <div className={`${cardClass} cursor-default opacity-60`}>{content}</div>;
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cardClass} transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 active:scale-[0.99] dark:hover:bg-white/10`}
    >
      {content}
    </a>
  );
}
