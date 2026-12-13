import Image from "next/image";
import type { Profile } from "@/data/profile";

type ProfileHeaderProps = {
  profile: Profile;
};

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 색 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-12px_rgba(196,112,72,0.45),0_4px_12px_-4px_rgba(196,112,72,0.25)] ring-1 ring-white/80">
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          width={128}
          height={128}
          loading="eager"
          // Cloudflare에 이미지 최적화 서버를 두지 않아 원본 그대로 사용
          unoptimized
          className="size-28 rounded-full object-cover object-[55%_40%] sm:size-32"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-[#3a2f2a]">
        {profile.name}
      </h1>
      <p className="mt-1.5 text-[15px] text-[#3a2f2a]/60">{profile.bio}</p>
    </header>
  );
}
