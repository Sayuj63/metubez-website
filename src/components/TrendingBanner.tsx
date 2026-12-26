import Image from "next/image";
import { Inter } from "next/font/google";
import WatchButton from "@/components/WatchButton";
import { getT } from "@/i18n/server";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export default async function TrendingBanner() {
  const { t, locale } = await getT();

  // Caption centres, as a percentage of the phone artwork.
  const captions = [
    { label: t("home.trendingCooking"), left: 15.15, top: 90.6, rotate: -12 },
    { label: t("home.trendingDrama"), left: 32.54, top: 83.3, rotate: -6 },
    { label: t("home.trendingKids"), left: 50, top: 75.9, rotate: 0 },
    { label: t("home.trendingTech"), left: 67.36, top: 83.3, rotate: 6 },
    { label: t("home.trendingPodcast"), left: 84.71, top: 90.6, rotate: 12 },
  ];

  const button =
    "inline-flex h-[50px] items-center justify-center rounded-[10px] px-[30px] text-[15px] font-bold tracking-[-0.01em] text-white transition-colors";

  return (
    <section
      className={`${inter.className} overflow-hidden bg-[#0a0a0a] bg-[radial-gradient(500px_460px_at_50%_100%,#0e2012_0%,#0a0a0a_100%)] pt-10 pb-10 md:pt-[50px] md:pb-[34px]`}
    >
      <div className="px-5 text-center">
        <p className="inline-flex items-center rounded-full border border-[#1d5a30] bg-[#124123] px-[18px] py-[7px] text-[11px] md:text-[12px] font-bold uppercase leading-[18px] tracking-[0.14em] text-[#b9f36b]">
          {t("home.trendingBadge")}
        </p>
        <h2 className={`mt-4 text-[34px] sm:text-[48px] md:text-[64px] font-extrabold leading-[1.05] text-white ${locale === "en" ? "tracking-[-0.036em]" : ""}`}>
          {t("home.trendingTitle1")}
          <span className="block text-[#31B24B]">
            {t("home.trendingTitle2")}
          </span>
        </h2>
        <p className="mx-auto mt-3 md:mt-2 max-w-[560px] text-[15px] md:text-[18px] leading-[1.25] text-[#8a8a8a]">
          {t("home.trendingSub")}
        </p>
      </div>

      {/* Wider than the screen on phones so the artwork stays readable. */}
      <div className="relative left-1/2 mt-7 md:mt-5 aspect-[1472/266] w-[150%] md:w-[92%] max-w-[1472px] -translate-x-1/2">
        <Image
          src="/banners/home-trending-phones.webp"
          alt="MeTubez videos playing full-screen on five phones: cooking, drama, kids, tech and podcast"
          fill
          sizes="(max-width: 767px) 150vw, (max-width: 1600px) 92vw, 1472px"
          className="object-contain"
        />
        {captions.map((c) => (
          <span
            key={c.label}
            className="absolute whitespace-nowrap text-[8px] md:text-[clamp(8px,0.8vw,13px)] font-bold uppercase leading-none tracking-[0.12em] text-[#b5b5b5]"
            style={{
              left: `${c.left}%`,
              top: `${c.top}%`,
              transform: `translate(-50%, -50%) rotate(${c.rotate}deg)`,
            }}
          >
            {c.label}
          </span>
        ))}
      </div>

      <div className="mt-10 md:mt-[92px] flex flex-wrap justify-center gap-[15px] px-5">
        <a
          href="#download"
          className={`${button} bg-[#31B24B] shadow-[0_6px_24px_rgba(49,178,75,0.35)] hover:bg-[#279940]`}
        >
          {t("home.trendingExplore")}
        </a>
        <WatchButton
          className={`${button} cursor-pointer border border-[#33423a] bg-[#101f14] shadow-[0_6px_24px_rgba(49,178,75,0.2)] hover:border-[#31B24B]`}
        >
          {t("home.trendingWatch")}
        </WatchButton>
      </div>
    </section>
  );
}
