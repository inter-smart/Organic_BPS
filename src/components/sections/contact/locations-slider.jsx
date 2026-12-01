"use client";

import { Suspense, useState } from "react";
import { ChevronLeft, ChevronRight, Mail, Phone } from "lucide-react";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Reveal from "@/components/common/reveal";
import { cn } from "@/lib/utils";

const ctrl =
  "flex size-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors duration-300 hover:border-basecolor focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-basecolor3 motion-reduce:transition-none";

function Office({ office }) {
  return (
    <div>
      <h3 className="text-3xl font-medium lg:text-[clamp(28px,calc(50*var(--u)),50px)] 3xl:text-[50px]">
        {office?.location}
      </h3>
      <p className="mt-2 text-xs font-bold tracking-[0.3em] text-basecolor8 uppercase lg:mt-[calc(12*var(--u))] lg:text-eyebrow 3xl:text-xl">
        {office?.country}
      </p>
      <p className="mt-4 max-w-100 text-base text-[#767575] lg:mt-[calc(26*var(--u))] lg:text-lead 3xl:text-xl">
        {office?.address}
      </p>
      {office?.email ? (
        <a
          href={`mailto:${office.email}`}
          className="mt-6 flex items-center gap-3 text-base underline hover:text-white/80 lg:mt-[calc(40*var(--u))] lg:text-lead 3xl:text-xl"
        >
          <Mail
            aria-hidden="true"
            className="size-4 shrink-0 text-basecolor"
          />
          {office.email}
        </a>
      ) : null}
      {office?.phone ? (
        <a
          href={`tel:${office.phone.replace(/\s+/g, "")}`}
          className="mt-3.75 flex items-center gap-3 text-base underline hover:text-white/80 lg:text-lead 3xl:text-xl"
        >
          <Phone
            aria-hidden="true"
            className="size-4 shrink-0 text-basecolor"
          />
          {office.phone}
        </a>
      ) : null}
    </div>
  );
}

export default function LocationsSlider({
  offices = [],
  label = "Office locations",
}) {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [snaps, setSnaps] = useState(0);

  const syncSwiper = (swiper) => {
    setSnaps(swiper.snapGrid?.length ?? 0);
    setActiveIndex(swiper.snapIndex ?? 0);
    setActiveSlide(swiper.activeIndex ?? 0);
  };

  return (
    <Reveal
      variant="up"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="mt-8 lg:mt-[calc(60*var(--u))]"
    >
      {/* Swiper reads the clock while rendering, so it cannot be prerendered */}
      <Suspense
        fallback={
          <div className="flex overflow-hidden">
            {offices?.map((office, i) => (
              <div
                key={office?.id ?? i}
                className="shrink-0 basis-full sm:basis-1/2 sm:not-first:pl-12 min-[1024px]:not-first:pl-24"
              >
                <Office office={office} />
              </div>
            ))}
          </div>
        }
      >
        <Swiper
          modules={[A11y]}
          aria-label={label}
          slidesPerView={1}
          spaceBetween={24}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 48,
            },
            1024: {
              slidesPerView: 2,
              spaceBetween: 96,
            },
          }}
          onSwiper={(swiper) => {
            setSwiperInstance(swiper);
            syncSwiper(swiper);
          }}
          onSlideChange={syncSwiper}
          onSnapGridLengthChange={syncSwiper}
          onResize={syncSwiper}
          className="w-full"
        >
          {offices?.map((office, i) => (
            <SwiperSlide
              key={office?.id ?? i}
              className={cn(
                "relative h-auto",
                i === activeSlide &&
                  i < offices.length - 1 &&
                  "sm:after:absolute sm:after:top-0 sm:after:bottom-0 sm:after:right-0 sm:after:w-px sm:after:bg-white/15 h-auto",
              )}
            >
              <Office office={office} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Suspense>

      {snaps > 1 ? (
        <div className="mt-8 flex items-center justify-start gap-3 ">
          <button
            type="button"
            aria-label="Previous location"
            onClick={() => swiperInstance?.slidePrev()}
            className={ctrl}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <div className="flex items-center">
            {Array.from({ length: snaps }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to location slide ${i + 1}`}
                aria-current={i === activeIndex ? "true" : undefined}
                onClick={() => swiperInstance?.slideTo(i)}
                className="group flex size-6 min-h-[24px] min-w-[24px] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-basecolor3"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300 motion-reduce:transition-none",
                    i === activeIndex
                      ? "w-6 bg-basecolor"
                      : "w-2 bg-white/40 group-hover:bg-white/70",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next location"
            onClick={() => swiperInstance?.slideNext()}
            className={ctrl}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      ) : null}
    </Reveal>
  );
}
