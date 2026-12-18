export type LinkItem = {
  id: string;
  title: string;
  url?: string;
  icon?: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값입니다. 진짜 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "Ko개발",
  bio: "요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.png",
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/counkko90", icon: "🐙" },
    // 블로그 주소가 생기면 url에 넣어 주세요. 비어 있으면 '준비 중' 카드로 보여요.
    { id: "blog", title: "블로그", icon: "📝" },
    { id: "email", title: "이메일", url: "mailto:counkko90@gmail.com", icon: "✉️" },
  ],
};
