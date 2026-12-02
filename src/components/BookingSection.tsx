import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { BOOKING_SERVICES, PRACTICE_INFO } from '../data/practiceData';

interface BookingSectionProps {
  selectedService: string;
  onSelectedServiceChange: (service: string) => void;
  focusTrigger: number;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
}

interface SubmittedRequest {
  name: string;
  service: string;
  date: string;
}

export function BookingSection({
  selectedService,
  onSelectedServiceChange,
  focusTrigger,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] =
    useState<SubmittedRequest | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (focusTrigger > 0) {
      setSubmittedRequest(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  function validateForm(): FormErrors {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.';
    } else if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!selectedService) {
      nextErrors.service = 'Please select the service you need.';
    }
    return nextErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedRequest({
      name: name.trim(),
      service: selectedService,
      date: preferredDate,
    });
    setName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setNotes('');
    onSelectedServiceChange('');
  }

  return (
    <section id="contact" className="py-12 lg:py-20 bg-surface">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
        {/* Practice Visit Information */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="type-label-sm uppercase text-primary">
              Visit &amp; Book
            </span>
            <h2 className="type-headline-lg text-on-surface text-balance">
              Book your unhurried visit in Tokai.
            </h2>
            <p className="type-body-md text-on-surface-variant text-pretty">
              Request an appointment online or call our reception directly. Every
              booking is confirmed personally.
            </p>
          </div>

          <div className="rounded-2xl bg-inverse-surface text-inverse-on-surface p-6 flex flex-col gap-4 shadow-md">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container inline-flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="type-label-lg text-inverse-on-surface">
                  {PRACTICE_INFO.addressTitle}
                </span>
                <span className="type-body-sm text-secondary-container">
                  {PRACTICE_INFO.addressLine1}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container inline-flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <a
                  href={PRACTICE_INFO.phoneHref}
                  className="type-label-lg text-primary-container underline hover:text-inverse-on-surface transition-colors w-fit"
                >
                  {PRACTICE_INFO.phoneDisplay}
                </a>
                <a
                  href={PRACTICE_INFO.emailHref}
                  className="type-body-sm text-secondary-container underline hover:text-inverse-on-surface transition-colors w-fit"
                >
                  {PRACTICE_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container inline-flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="type-label-lg text-inverse-on-surface">
                  Opening Hours
                </span>
                <span className="type-body-sm text-secondary-container">
                  {PRACTICE_INFO.hoursDetailed}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-outline flex flex-wrap gap-2">
              <a
                href={PRACTICE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-primary-container text-on-primary-container type-label-lg whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Appointment Request Form */}
        <div className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 lg:p-8 flex flex-col gap-4 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-outline-variant">
              <h3 className="type-title-lg text-on-surface">
                Request an Appointment
              </h3>
              <span className="type-label-sm uppercase text-primary shrink-0 whitespace-nowrap">
                Direct Reply
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="type-label-lg text-on-surface">Full name</span>
                <input
                  ref={nameInputRef}
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full h-12 rounded-md border border-outline-variant bg-surface px-4 type-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary-container outline-none"
                />
                {errors.name && (
                  <span className="type-body-sm text-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="type-label-lg text-on-surface">
                  Phone number
                </span>
                <input
                  type="tel"
                  inputMode="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  placeholder="021 000 0000"
                  aria-invalid={Boolean(errors.phone)}
                  className="w-full h-12 rounded-md border border-outline-variant bg-surface px-4 type-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary-container outline-none"
                />
                {errors.phone && (
                  <span className="type-body-sm text-error" role="alert">
                    {errors.phone}
                  </span>
                )}
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="type-label-lg text-on-surface">
                  Email address
                </span>
                <input
                  type="email"
                  inputMode="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full h-12 rounded-md border border-outline-variant bg-surface px-4 type-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary-container outline-none"
                />
                {errors.email && (
                  <span className="type-body-sm text-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="type-label-lg text-on-surface">
                  Preferred date
                </span>
                <input
                  type="date"
                  min={todayIso}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full h-12 rounded-md border border-outline-variant bg-surface px-4 type-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="type-label-lg text-on-surface">
                Service needed
              </span>
              <select
                required
                value={selectedService}
                onChange={(e) => {
                  onSelectedServiceChange(e.target.value);
                  if (errors.service)
                    setErrors((p) => ({ ...p, service: undefined }));
                }}
                aria-invalid={Boolean(errors.service)}
                className="w-full h-12 rounded-md border border-outline-variant bg-surface px-4 type-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container outline-none"
              >
                <option value="">Select a service</option>
                {BOOKING_SERVICES.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
              {errors.service && (
                <span className="type-body-sm text-error" role="alert">
                  {errors.service}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="type-label-lg text-on-surface">
                Notes (optional)
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about your visual needs or preferred time of day..."
                className="w-full rounded-md border border-outline-variant bg-surface p-4 type-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary-container outline-none resize-none"
              />
            </label>

            <div className="pt-2 flex flex-col gap-3">
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-primary-container text-on-primary-container type-label-lg inline-flex items-center justify-center gap-2 transition-transform duration-150 ease-out hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Submit Booking Request</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {submittedRequest && (
                <div
                  role="status"
                  className="rounded-xl border border-success/30 bg-surface-container-low p-4 flex items-start gap-3 text-left"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <p className="type-body-sm font-semibold text-success">
                      Thank you, {submittedRequest.name} — we&apos;ll contact you
                      shortly from 021-712 8069 to confirm your appointment.
                    </p>
                    <p className="type-body-sm text-on-surface-variant">
                      Requested: {submittedRequest.service}
                      {submittedRequest.date
                        ? ` · Preferred date: ${submittedRequest.date}`
                        : ''}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
