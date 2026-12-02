import { Eye, Glasses, Heart } from 'lucide-react';
import { PRACTICE_PILLARS, type PracticePillar } from '../data/practiceData';

function renderPillarIcon(iconName: PracticePillar['iconName']) {
  switch (iconName) {
    case 'eye':
      return <Eye className="w-5 h-5" aria-hidden="true" />;
    case 'glasses':
      return <Glasses className="w-5 h-5" aria-hidden="true" />;
    case 'heart':
      return <Heart className="w-5 h-5" aria-hidden="true" />;
  }
}

export function PracticeSection() {
  return (
    <section
      id="practice"
      className="py-12 lg:py-20 bg-inverse-surface text-inverse-on-surface"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8 flex flex-col gap-8">
        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <span className="type-label-sm uppercase text-primary-container">
              The Practice
            </span>
            <h2 className="type-headline-lg text-inverse-on-surface text-balance">
              Independent, leafy, and unhurried — eye care built around you.
            </h2>
          </div>
          <p className="lg:col-span-5 type-body-lg text-secondary-container text-pretty">
            Nestled in Tokai Village Centre, we trade rushed retail turnover for continuity, clinical precision, and honest frame styling.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {PRACTICE_PILLARS.map((pillar) => {
            const isChartreuse = pillar.variant === 'chartreuse';
            return (
              <article
                key={pillar.numberLabel}
                className={`h-full rounded-xl p-6 flex flex-col justify-between gap-6 ${
                  isChartreuse
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface text-on-surface'
                }`}
              >
                <header className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-full inline-flex items-center justify-center ${
                      isChartreuse
                        ? 'bg-inverse-surface text-primary-container'
                        : 'bg-primary-container text-on-primary-container'
                    }`}
                  >
                    {renderPillarIcon(pillar.iconName)}
                  </div>
                  <span
                    className={`type-label-sm uppercase ${
                      isChartreuse
                        ? 'text-on-primary-container'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {pillar.numberLabel}
                  </span>
                </header>

                <div className="flex flex-col gap-2">
                  <h3
                    className={`type-title-lg ${
                      isChartreuse ? 'text-on-primary-container' : 'text-on-surface'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`type-body-md text-pretty ${
                      isChartreuse
                        ? 'text-on-primary-container'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
