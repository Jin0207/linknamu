import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative flex flex-1 justify-center overflow-hidden bg-gradient-to-b from-[#fdf6ec] via-[#fce9dc] to-[#f9d5c0] px-6 pt-20 pb-12 sm:pt-28">
      {/* 글래스 카드 뒤로 비치는 은은한 색 번짐 (장식용) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-20 size-72 rounded-full bg-[#ffd8b5] opacity-60 blur-3xl" />
        <div className="absolute top-1/3 -right-24 size-80 rounded-full bg-[#ffc4b0] opacity-50 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 size-72 rounded-full bg-[#ffe6c7] opacity-70 blur-3xl" />
      </div>

      <div className="relative flex w-full max-w-sm flex-col">
        <ProfileHeader profile={profile} />

        <ul className="mt-12 flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <footer className="mt-auto pt-16 text-center text-xs tracking-[0.2em] text-[#3a2f2a]/35">
          링크나무
        </footer>
      </div>
    </main>
  );
}
