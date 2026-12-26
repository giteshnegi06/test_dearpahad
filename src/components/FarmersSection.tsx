import Image from "next/image";
import { farmersFilm } from "@/data/farmers";
import BackgroundVideo from "./BackgroundVideo";

export default function FarmersSection() {
  return (
    <section
      aria-labelledby="farmers-title"
      // Overlaps the section below, whose colour shows through the ridge cut.
      className="relative z-10 mb-[calc(var(--ridge)*-1-2px)]"
    >
      <div className="ridge-film relative isolate flex h-[clamp(440px,50vw,900px)] items-center justify-center bg-forest">
        <Image
          src={farmersFilm.cover}
          alt=""
          fill
          // On phones the picture is cropped to the film's height.
          sizes="(max-width: 640px) 950px, 100vw"
          className="-z-10 object-cover"
        />
        <BackgroundVideo
          src={farmersFilm.src}
          mobileSrc={farmersFilm.mobileSrc}
        />
        {/* A light shade only behind the headline, so the film stays bright. Not bg-radial: its way of mixing
            colours holds Chrome up for a moment when it is first drawn. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(0_0_0/0.45),transparent_70%)]"
        />
        <h2
          id="farmers-title"
          className="max-w-[1100px] px-5 text-center text-[clamp(26px,7.7vw,30px)] leading-[1.15] font-extrabold tracking-[0.02em] text-balance text-white uppercase text-shadow-lg sm:text-[42px] lg:text-[54px] min-[2200px]:text-[72px]"
        >
          Grown with pride in the mountains
        </h2>
      </div>
    </section>
  );
}
