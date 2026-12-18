import type { LinkItem } from "@/data/profile";

const cardClass =
  // 글래스모피즘: 반투명 흰 배경 + 배경 흐림 + 얇은 밝은 테두리
  "flex w-full items-center gap-3 rounded-3xl border border-white/70 bg-white/45 px-6 py-[18px] text-[15px] font-semibold tracking-tight shadow-[0_8px_28px_-14px_rgba(120,70,40,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_28px_-14px_rgba(0,0,0,0.6)]";

type Props = {
  link: LinkItem;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  const content = (
    <>
      {/* 왼쪽(아이콘)과 오른쪽(클릭 수) 칸 너비를 같게 해서 제목이 가운데에 오도록 함 */}
      <span className="w-12 text-lg" aria-hidden>
        {link.icon}
      </span>
      <span className="flex-1 text-center">
        {link.title}
        {!link.url && <span className="ml-2 text-xs font-normal text-stone-400 dark:text-stone-500">(준비 중)</span>}
      </span>
      <span className="w-12 text-right text-xs font-normal tabular-nums text-stone-400 dark:text-stone-500">
        {link.url && `${count.toLocaleString("ko-KR")}회`}
      </span>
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
      onClick={onClick}
      className={`${cardClass} transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 active:scale-[0.99] dark:hover:bg-white/10`}
    >
      {content}
    </a>
  );
}
