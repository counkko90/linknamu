"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "@/components/LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 받기 전에는 모두 0회
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data?.counts && setCounts(data.counts))
      .catch(() => {}); // 실패하면 0회로 둠
  }, []);

  const handleClick = (id: string) => {
    // 화면은 바로 +1 하고, 서버에도 +1 요청
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 페이지를 떠나도 요청이 끝까지 가도록
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setCounts((prev) => ({ ...prev, [id]: data.count })))
      .catch(() => setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 1) - 1) }))); // 실패하면 되돌림
  };

  return (
    <ul className="mt-12 flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
