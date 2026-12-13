import type { IconType } from "react-icons";
import { FiLink } from "react-icons/fi";
import { SiGithub, SiInstagram, SiVelog } from "react-icons/si";
import type { LinkItem } from "@/data/profile";

/** 링크 id별 아이콘. 목록에 없는 링크는 기본 링크 아이콘을 씁니다. */
const icons: Record<string, IconType> = {
  github: SiGithub,
  blog: SiVelog,
  instagram: SiInstagram,
};

type LinkCardProps = {
  link: LinkItem;
  count: number;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: LinkCardProps) {
  const Icon = icons[link.id] ?? FiLink;

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      data-link-id={link.id}
      onClick={onClick}
      className="relative flex w-full items-center justify-center gap-2.5 rounded-3xl border border-white/70 bg-white/45 px-16 py-[18px] text-[15px] font-semibold text-[#3a2f2a] shadow-[0_8px_24px_-12px_rgba(160,90,60,0.25)] backdrop-blur-md transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(160,90,60,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4704a] active:translate-y-0"
    >
      <Icon aria-hidden="true" className="size-[18px] shrink-0 opacity-80" />
      <span>{link.title}</span>
      <span
        title="클릭 수"
        className="absolute right-6 text-xs font-medium tabular-nums text-[#3a2f2a]/45"
      >
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
