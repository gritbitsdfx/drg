import { ArrowRight, Flower2 } from 'lucide-react';
import { HIGHLIGHT_STRIP_ITEMS, PRACTICE_INFO } from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onSelectIridology: () => void;
}

export function HeroSection({ onSelectIridology }: HeroSectionProps) {
  return (
    <>
      <section id="hero" className="py-12 lg:py-20 bg-surface">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-inverse-surface text-inverse-on-surface">
              <span className="w-2 h-2 rounded-full bg-primary-container shrink-0" aria-hidden="true" />
              <span className="type-label-sm uppercase">
                14 Years in Tokai • Boutique Eye Care
              </span>
            </span>

            <h1 className="type-display-lg text-on-surface text-balance">
              Sharp vision,{' '}
              <span className="inline-block bg-primary-container text-on-primary-container px-2 rounded-sm">
                with time &amp; heart.
              </span>
            </h1>

            <p className="type-body-lg text-on-surface-variant max-w-prose text-pretty">
              Independent optometry in Tokai Village Centre. Unhurried clinical exams, curated eyewear styling, and holistic iridology led by Devlatha Ramphal.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 h-12 pl-7 pr-3 rounded-full bg-inverse-surface text-inverse-on-surface type-label-lg whitespace-nowrap shrink-0 transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Book Appointment</span>
                <span
                  className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container inline-flex items-center justify-center"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface type-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:bg-surface-container-low active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Bento Hero Visual Stack */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-12 rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-md">
              <ResilientImage
                src={PRACTICE_INFO.heroImage}
                alt="Handcrafted optical frames displayed on warm travertine stone in DRG Optical boutique"
                className="w-full aspect-[16/10] object-cover"
                fallbackTitle="Curated Independent Eyewear"
                fallbackSubtitle="Handcrafted frames fitted personally in Tokai Village Centre."
              />
            </div>

            <div className="col-span-6 sm:col-span-4 rounded-xl bg-inverse-surface text-inverse-on-surface p-4 flex flex-col justify-between gap-2">
              <span className="type-headline-md text-primary-container tabular-nums">14+</span>
              <span className="type-body-sm text-inverse-on-surface">
                Years serving Tokai families
              </span>
            </div>

            <div className="col-span-6 sm:col-span-4 rounded-xl bg-primary-container text-on-primary-container p-4 flex flex-col justify-between gap-2">
              <span className="type-headline-md text-on-primary-container tabular-nums">25+</span>
              <span className="type-body-sm text-on-primary-container">
                Years clinical optometry
              </span>
            </div>

            <button
              type="button"
              onClick={onSelectIridology}
              className="col-span-12 sm:col-span-4 rounded-xl bg-surface-container-lowest border border-outline-variant p-4 flex flex-col justify-between gap-2 text-left transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Flower2 className="w-6 h-6 text-primary" aria-hidden="true" />
              <span className="type-label-lg text-on-surface">Holistic Iridology</span>
            </button>
          </div>
        </div>
      </section>

      {/* Signature Chartreuse Highlight Strip */}
      <section
        aria-label="Practice highlights"
        className="bg-primary-container text-on-primary-container border-y border-outline-variant"
      >
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          {HIGHLIGHT_STRIP_ITEMS.map((item) => (
            <span key={item} className="type-label-sm uppercase">
              {item}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
