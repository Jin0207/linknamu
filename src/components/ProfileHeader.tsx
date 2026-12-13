import Image from "next/image";
import type { Profile } from "@/data/profile";

type ProfileHeaderProps = {
  profile: Profile;
};

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={112}
        height={112}
        loading="eager"
        className="size-24 rounded-full object-cover ring-4 ring-white shadow-md sm:size-28"
      />
      <h1 className="mt-4 text-xl font-bold sm:text-2xl">{profile.name}</h1>
      <p className="mt-1 text-sm text-neutral-600 sm:text-base">
        {profile.bio}
      </p>
    </header>
  );
}
