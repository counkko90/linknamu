import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] dark:border-gray-800 dark:bg-gray-900"
    >
      {link.icon && <span className="text-lg" aria-hidden>{link.icon}</span>}
      <span className="flex-1 text-center">{link.title}</span>
      {/* 아이콘 자리와 균형을 맞추기 위한 빈 칸 */}
      {link.icon && <span className="w-[1.125rem]" aria-hidden />}
    </a>
  );
}
