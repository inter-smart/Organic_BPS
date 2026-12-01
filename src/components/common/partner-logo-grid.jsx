"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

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

function getRowCount() {
  if (typeof window === "undefined") return 3;
  if (window.matchMedia("(min-width: 1024px)").matches) return 3;
  if (window.matchMedia("(min-width: 640px)").matches) return 2;
  return 1;
}

export default function PartnerLogoGrid({
  logos = [],
  label = "Organisations we work with",
  bleed = false,
  className,
}) {
  const [rows, setRows] = useState(null);

  useEffect(() => {
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqSm = window.matchMedia("(min-width: 640px)");
    const update = () => setRows(getRowCount());
    update();
    mqLg.addEventListener("change", update);
    mqSm.addEventListener("change", update);
    return () => {
      mqLg.removeEventListener("change", update);
      mqSm.removeEventListener("change", update);
    };
  }, []);

  const gridClassName = cn("w-full", bleed && "lg:w-[126.2%]", className);

  // Group logos into fixed vertical columns so Swiper loops columns cleanly without JS Grid row-shuffling
  const columns = useMemo(() => {
    if (!logos || logos.length === 0 || !rows) return [];
    const slidesPerView = rows === 1 ? 2 : 3;
    const minColumns = slidesPerView * 2;
    const minItems = minColumns * rows;
    const totalItems = Math.max(
      minItems,
      Math.ceil(logos.length / rows) * rows,
    );
    const cols = [];
    for (let i = 0; i < totalItems; i += rows) {
      const col = [];
      for (let r = 0; r < rows; r++) {
        col.push(logos[(i + r) % logos.length]);
      }
      cols.push(col);
    }
    return cols;
  }, [logos, rows]);

  if (!rows || columns.length === 0) {
    return (
      <div
        role="region"
        aria-label={label}
        className={cn(
          gridClassName,
          "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4",
        )}
      >
        {logos.map((logo, i) => (
          <LogoCard key={`${logo.id || i}-${i}`} logo={logo} />
        ))}
      </div>
    );
  }

  const slidesPerView = rows === 1 ? 2 : 3;
  const spaceBetween = rows === 1 ? 12 : 16;

  return (
    <Swiper
      key={rows}
      aria-label={label}
      aria-roledescription="carousel"
      className={gridClassName}
      modules={[A11y, Autoplay]}
      role="region"
      loop={columns.length > slidesPerView}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      speed={800}
      slidesPerGroup={1}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
    >
      {columns.map((col, colIndex) => (
        <SwiperSlide key={`col-${colIndex}`}>
          <div className="flex flex-col gap-3 sm:gap-4">
            {col.map((logo, rowIndex) => (
              <LogoCard
                key={`${logo?.id || "logo"}-${colIndex}-${rowIndex}`}
                logo={logo}
              />
            ))}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
