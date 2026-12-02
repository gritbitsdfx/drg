import { Quote } from 'lucide-react';
import { PRACTICE_INFO } from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

export function OptometristSection() {
  return (
    <section id="optometrist" className="py-12 lg:py-20 bg-surface">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-primary-container p-4 shadow-md">
            <ResilientImage
              src={PRACTICE_INFO.optometristImage}
              alt="Devlatha Ramphal — Principal Optometrist and Iridologist at DRG Optical"
              className="w-full aspect-[3/4] object-cover object-top rounded-xl bg-surface-container-lowest"
              fallbackTitle="Devlatha Ramphal"
              fallbackSubtitle="Principal Optometrist & Qualified Iridologist"
            />
            <div className="mt-4 rounded-xl bg-inverse-surface text-inverse-on-surface px-4 py-2.5 flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="type-label-lg text-inverse-on-surface">
                  Devlatha Ramphal
                </span>
                <span className="type-body-sm text-secondary-container">
                  B.Optom (UKZN) • Iridologist
                </span>
              </div>
              <span
                className="w-3 h-3 rounded-full bg-primary-container shrink-0"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="type-label-sm uppercase text-primary">
              The Optometrist
            </span>
            <h2 className="type-headline-lg text-on-surface">Meet Dev</h2>
          </div>

          <div className="flex flex-col gap-4 max-w-prose">
            <p className="type-body-lg text-on-surface-variant text-pretty">
              DRG Optical is owned and managed by{' '}
              <strong className="font-semibold text-on-surface">
                Devlatha Ramphal
              </strong>
              , a UKZN graduate with a Bachelor of Optometry and over 25 years
              of clinical experience. After building her career in Durban, Dev
              relocated to Cape Town to establish a practice rooted in community
              and care.
            </p>
            <p className="type-body-lg text-on-surface-variant text-pretty">
              Her boutique practice in Tokai Village Centre is a trusted
              destination for families and patients seeking a holistic approach.
              As a qualified{' '}
              <strong className="font-semibold text-on-surface">
                Iridologist
              </strong>
              , Dev integrates iris analysis to support systemic wellness
              alongside visual function.
            </p>
          </div>

          <blockquote className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-2 shadow-sm">
            <Quote className="w-6 h-6 text-primary" aria-hidden="true" />
            <p className="type-title-lg text-on-surface text-pretty">
              “Eye care is Dev’s passion, and DRG Optical is her vision for
              quality, unhurried care.”
            </p>
            <footer className="type-label-sm uppercase text-on-surface-variant">
              Devlatha Ramphal • Founder
            </footer>
          </blockquote>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-4 flex flex-col gap-1">
              <span className="type-title-lg text-on-surface tabular-nums">
                25+ Years
              </span>
              <span className="type-body-sm text-on-surface-variant">
                Clinical practice &amp; dispensing
              </span>
            </div>
            <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-4 flex flex-col gap-1">
              <span className="type-title-lg text-primary-container">
                B.Optom (UKZN)
              </span>
              <span className="type-body-sm text-secondary-container">
                Qualified Iridologist
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
