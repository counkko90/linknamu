import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={256}
        height={256}
        priority
        // 흰 테두리 + 따뜻한 그림자로 살짝 떠 있는 느낌
        className="h-32 w-32 rounded-full object-cover ring-4 ring-white/80 shadow-[0_14px_32px_-12px_rgba(160,85,45,0.5)] dark:ring-white/10 dark:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.7)]"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">{bio}</p>
    </section>
  );
}
