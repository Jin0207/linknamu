export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  /** 클릭 수 집계에 쓰일 고유 ID */
  id: string;
  title: string;
  url: string;
};

// TODO: 실제 내 정보와 링크로 바꿔 주세요.
export const profile: Profile = {
  name: "사용자",
  bio: "개발자",
  imageUrl: "/profile.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "blog", title: "블로그", url: "https://velog.io" },
  { id: "instagram", title: "Instagram", url: "https://instagram.com" },
];
