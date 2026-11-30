"use client";

import { Suspense, useMemo } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { A11y, Autoplay, Grid } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";

function LogoCard({ logo }) {
  return (
    <div className="flex aspect-[330/242] items-center justify-center rounded-[20px] bg-basecolor28 lg:rounded-[calc(20*var(--u))]">
      <div className="relative h-[60%] w-3/4">
        <Image
          src={logo?.image}
          alt={logo?.image_alt_tag || "Partner logo"}
          title={logo?.image_alt_tag || "Partner logo"}
          fill
          draggable={false}
          sizes="(min-width: 640px) 30vw, 40vw"
          className="object-contain"
        />
      </div>
    </div>
  );
}

export default function PartnerLogoGrid({
  logos = [],
  label = "Organisations we work with",
  bleed = false,
  className,
}) {
  const gridClassName = cn(
    "w-full",
    bleed && "lg:w-[126.2%]",
    className,
  );

  // Duplicate items if needed so multi-row Swiper has enough slides to loop smoothly
  const items = useMemo(() => {
    if (!logos || logos.length === 0) return [];
    if (logos.length >= 18) return logos;
    const repeatCount = Math.ceil(18 / logos.length);
    const repeated = [];
    for (let i = 0; i < repeatCount; i++) {
      repeated.push(...logos);
    }
    return repeated;
  }, [logos]);

  return (
    <Suspense
      fallback={
        <div
          role="region"
          aria-label={label}
          className={cn(gridClassName, "grid grid-cols-2 gap-3 sm:grid-cols-3")}
        >
          {logos.map((logo, i) => (
            <LogoCard key={`${logo.id || i}-${i}`} logo={logo} />
          ))}
        </div>
      }
    >
      <Swiper
        aria-label={label}
        aria-roledescription="carousel"
        className={gridClassName}
        modules={[A11y, Autoplay, Grid]}
        role="region"
        loop={items.length > 3}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        speed={800}
        slidesPerGroup={1}
        slidesPerView={2}
        spaceBetween={12}
        breakpoints={{
          640: {
            grid: {
              fill: "row",
              rows: 2,
            },
            slidesPerGroup: 1,
            slidesPerView: 3,
            spaceBetween: 16,
          },
          1024: {
            grid: {
              fill: "row",
              rows: 3,
            },
            slidesPerGroup: 1,
            slidesPerView: 3,
            spaceBetween: 16,
          },
        }}
      >
        {items.map((logo, i) => (
          <SwiperSlide key={`${logo.id || "logo"}-${i}`}>
            <LogoCard logo={logo} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Suspense>
  );
}
