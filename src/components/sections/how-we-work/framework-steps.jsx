"use client";

import { Suspense } from "react";
import Reveal from "@/components/common/reveal";
import { text } from "@/lib/cms-text";
import { cn } from "@/lib/utils";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

function Step({ item, index }) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center px-4 text-center lg:pt-[calc(10*var(--u))]",
        index > 0 &&
          "lg:before:absolute lg:before:top-[calc(22*var(--u))] lg:before:left-0 lg:before:h-[calc(87*var(--u))] lg:before:w-[1.5px] lg:before:bg-basecolor23",
      )}
    >
      <span
        aria-hidden="true"
        className="font-roboto text-xl/[1.18] font-semibold text-[#FF5847] lg:text-[clamp(16px,calc(22*var(--u)),22px)]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="mt-1 font-inter text-lg/[1.2] font-bold text-[#171717] uppercase lg:text-[clamp(15px,calc(20*var(--u)),20px)]/[1.2]">
        {item.title}
      </h3>
      <p className="mt-1 max-w-[16em] font-inter text-base/[1.22] font-medium text-pretty whitespace-pre-line text-[#414E58] lg:text-[clamp(14px,calc(18*var(--u)),18px)]/[1.22]">
        {text(item.description)}
      </p>
    </div>
  );
}

/** The four framework principles; rendered in a responsive Swiper slider. */
export default function FrameworkSteps({ items, label }) {
  return (
    <Reveal
      variant="up"
      once
      role="region"
      aria-label={label}
      className="mx-auto mt-10 max-w-[1145px] lg:mt-[calc(44*var(--u))]"
    >
      {/* Swiper reads the clock while rendering, so it cannot be prerendered */}
      <Suspense
        fallback={
          <div className="flex overflow-hidden">
            {items?.map((item, i) => (
              <div
                key={item.id ?? i}
                className="shrink-0 basis-full min-[480px]:basis-2/3 sm:basis-1/2 min-[1024px]:basis-1/4"
              >
                <Step item={item} index={i} />
              </div>
            ))}
          </div>
        }
      >
        <Swiper
          modules={[A11y]}
          aria-label={label}
          slidesPerView={1}
          spaceBetween={16}
          breakpoints={{
            480: {
              slidesPerView: 1.5,
              spaceBetween: 20,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 0,
            },
          }}
          className="w-full"
        >
          {items?.map((item, i) => (
            <SwiperSlide key={item.id ?? i}>
              <Step item={item} index={i} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Suspense>
    </Reveal>
  );
}
