import { PRACTICE_INFO, type ServiceCategory } from '../data/practiceData';

interface FooterProps {
  onSelectServiceCategory: (category: ServiceCategory) => void;
}

const FOOTER_SERVICES: { label: string; category: ServiceCategory }[] = [
  { label: 'Eye Examinations', category: 'clinical' },
  { label: 'Contact Lenses', category: 'clinical' },
  { label: 'Iridology', category: 'holistic' },
  { label: 'Repairs & Adjustments', category: 'eyewear' },
];

export function Footer({ onSelectServiceCategory }: FooterProps) {
  return (
    <footer className="bg-primary-container text-on-primary-container border-t border-outline-variant">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-12 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-inverse-surface text-primary-container inline-flex items-center justify-center shrink-0">
              <span className="type-title-md">D</span>
            </div>
            <span className="type-title-md">{PRACTICE_INFO.brandName}</span>
          </div>
          <p className="type-title-lg max-w-xs">Look and see your best.</p>
          <p className="type-body-sm max-w-sm">
            Independent optometry in Tokai Village Centre. Quality eye care,
            with time and heart — serving the Southern Suburbs for 14 years.
          </p>
        </div>

        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2">
            <span className="type-label-sm uppercase">Practice</span>
            <span className="type-body-sm">Block A, Unit D1</span>
            <span className="type-body-sm">Tokai Village Centre</span>
            <span className="type-body-sm">Cnr Tokai &amp; Vans Rd</span>
            <span className="type-body-sm">Tokai 7945</span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="type-label-sm uppercase">Contact</span>
            <a
              href={PRACTICE_INFO.phoneHref}
              className="type-body-sm underline w-fit hover:opacity-80 transition-opacity"
            >
              {PRACTICE_INFO.phoneDisplay}
            </a>
            <a
              href={PRACTICE_INFO.emailHref}
              className="type-body-sm underline w-fit hover:opacity-80 transition-opacity"
            >
              {PRACTICE_INFO.email}
            </a>
            <span className="type-body-sm">Mon–Fri 9am–5pm</span>
            <span className="type-body-sm">Sat 9am–1pm</span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="type-label-sm uppercase">Services</span>
            {FOOTER_SERVICES.map((item) => (
              <a
                key={item.label}
                href="#services"
                onClick={() => onSelectServiceCategory(item.category)}
                className="type-body-sm w-fit hover:underline"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-outline-variant">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="type-body-sm">
            © 2026 DRG OPTICAL • Independent Optometry • Tokai, Cape Town
          </span>
          <span className="type-body-sm">Crafted with time and heart</span>
        </div>
      </div>
    </footer>
  );
}
