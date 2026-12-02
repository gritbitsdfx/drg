import {
  ArrowRight,
  ClipboardCheck,
  Eye,
  Flower2,
  Glasses,
  Sun,
  Wrench,
} from 'lucide-react';
import {
  SERVICE_ITEMS,
  type ServiceCategory,
  type ServiceItem,
} from '../data/practiceData';

interface ServicesSectionProps {
  activeFilter: ServiceCategory;
  onFilterChange: (filter: ServiceCategory) => void;
  onBookService: (bookingOption: string) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'clinical', label: 'Clinical' },
  { id: 'eyewear', label: 'Eyewear' },
  { id: 'holistic', label: 'Iridology' },
];

function renderServiceIcon(iconName: ServiceItem['iconName']) {
  const iconClass = 'w-5 h-5 text-on-surface-variant';
  switch (iconName) {
    case 'clipboard':
      return <ClipboardCheck className={iconClass} aria-hidden="true" />;
    case 'glasses':
      return <Glasses className={iconClass} aria-hidden="true" />;
    case 'eye':
      return <Eye className={iconClass} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'spa':
      return <Flower2 className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({
  activeFilter,
  onFilterChange,
  onBookService,
}: ServicesSectionProps) {
  const visibleServices =
    activeFilter === 'all'
      ? SERVICE_ITEMS
      : SERVICE_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="services"
      className="py-12 lg:py-20 bg-surface-container-lowest border-y border-outline-variant"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="type-label-sm uppercase text-primary">
              Services
            </span>
            <h2 className="type-headline-lg text-on-surface text-balance">
              Comprehensive, careful, completely personal.
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter services"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.id)}
                  className={`h-10 px-5 rounded-full type-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-inverse-surface text-inverse-on-surface'
                      : 'border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="h-full rounded-xl border border-outline-variant bg-surface p-6 flex flex-col justify-between gap-4 transition-colors duration-150 hover:border-outline"
            >
              <div className="flex flex-col gap-4">
                <header className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-container text-on-primary-container type-label-lg tabular-nums">
                    {service.number}
                  </span>
                  {renderServiceIcon(service.iconName)}
                </header>
                <h3 className="type-title-lg text-on-surface">
                  {service.title}
                </h3>
                <p className="type-body-md text-on-surface-variant text-pretty">
                  {service.description}
                </p>
              </div>

              <a
                href="#contact"
                onClick={() => onBookService(service.bookingOption)}
                className="inline-flex items-center gap-1.5 type-label-lg text-primary hover:underline w-fit py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
