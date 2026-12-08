import Button from "@/components/common/button";
import Heading from "@/components/common/heading";
import Reveal from "@/components/common/reveal";
import { renderTitle } from "@/components/common/rich-text";
import LocationsSlider from "@/components/sections/contact/locations-slider";

const mapLabel = "Location Map";

export default function Locations({ data, title, offices = [], mapHref }) {
  return (
    <section
      id="locations"
      aria-labelledby="locations-title"
      className="relative bg-basecolor7 py-16 text-white sm:py-20 lg:py-27.5! 2xl:py-37.5! 3xl:py-45!"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-0">
          <div>
            <Reveal variant="up">
              <Heading
                as="h2"
                id="locations-title"
                size="display"
                className="text-white 3xl:text-[100px]!"
              >
                {/* <RichLines lines={title} /> */}
                {renderTitle(title)}
              </Heading>
            </Reveal>
            <Reveal
              as="p"
              variant="up"
              delay={0.1}
              className="mt-6 text-base/[1.6] font-medium text-white sm:text-lg/[1.6] lg:mt-[calc(36*var(--u))] lg:text-body"
            >
              {data?.description}
            </Reveal>
            {mapHref ? (
              <Reveal
                variant="up"
                delay={0.2}
                className="mt-8 lg:mt-[calc(40*var(--u))]"
              >
                <Button
                  href={mapHref}
                  variant="dark"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {mapLabel}
                </Button>
              </Reveal>
            ) : null}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.3em] text-basecolor8 uppercase lg:text-eyebrow 3xl:text-xl">
              {data?.location_title}
            </p>
            <LocationsSlider offices={offices} label={data?.location_title || "Office locations"} />
          </div>
        </div>
      </div>
    </section>
  );
}
