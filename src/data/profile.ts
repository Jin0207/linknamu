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

export const profile: Profile = {
  name: "상이",
  bio: "풀스택 개발자",
  imageUrl: "/mon.jfif",
};

// TODO: 실제 내 링크로 바꿔 주세요.

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "blog", title: "블로그", url: "https://velog.io" },
  { id: "instagram", title: "Instagram", url: "https://instagram.com" },
];
