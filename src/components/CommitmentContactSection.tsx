import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, MapPin, Phone, RotateCcw } from 'lucide-react';
import {
  BRAND_IDENTITY,
  FLAGSHIP_PROGRAMMES,
  OFFICE_LOCATIONS,
} from '../data/brochureContent';

interface CommitmentContactSectionProps {
  selectedProgrammeInterest: string;
  onProgrammeInterestChange: (value: string) => void;
}

interface FormValues {
  fullName: string;
  email: string;
  organisation: string;
  interest: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COACHING_IMAGE_URL =
  '/src/assets/images/leadership_coaching_session_1797859076020.jpg';

export function CommitmentContactSection({
  selectedProgrammeInterest,
  onProgrammeInterestChange,
}: CommitmentContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    organisation: '',
    interest: selectedProgrammeInterest,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setValues((prev) => ({ ...prev, interest: selectedProgrammeInterest }));
  }, [selectedProgrammeInterest]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief note (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedRecord({ ...values });
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedRecord) return;
    const summaryText = [
      `Partnership Inquiry — ${BRAND_IDENTITY.legalName}`,
      `Name: ${submittedRecord.fullName}`,
      `Email: ${submittedRecord.email}`,
      `Organisation: ${submittedRecord.organisation || 'Not specified'}`,
      `Focus: ${submittedRecord.interest}`,
      `Message: ${submittedRecord.message}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    setCopied(false);
    setValues({
      fullName: '',
      email: '',
      organisation: '',
      interest: 'General Partnership',
      message: '',
    });
    onProgrammeInterestChange('General Partnership');
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 lg:items-stretch">
          {/* Left Column: Commitment Statement + Editorial Leadership Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B8470A]">
                Our Commitment
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-[2.5rem] font-bold tracking-[-0.025em] text-[#0E2949] leading-[1.12]">
                Ready to <em className="italic font-semibold text-[#0B71A9]">transform</em> your workforce?
              </h2>
              <p className="mt-5 text-base leading-[1.72] text-[#4A5A6D]">
                {BRAND_IDENTITY.commitment}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {OFFICE_LOCATIONS.map((location) => (
                <article
                  key={location.name}
                  className="rounded-[18px] border border-[#D5DCE4]/80 bg-[#FAF6F0] p-5"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B8470A]">
                    {location.label}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0E2949]">
                    {location.name}
                  </h3>
                  <div className="mt-3 flex gap-2 text-sm leading-[1.55] text-[#4A5A6D]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B71A9]" aria-hidden="true" />
                    <address className="not-italic">
                      {location.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                  <a
                    href={`tel:${location.phoneHref}`}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0B71A9] hover:text-[#085A88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B71A9]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {location.phone}
                  </a>
                </article>
              ))}
            </div>

            <div className="soft-panel overflow-hidden rounded-[24px] bg-[#EFEAE2] aspect-[4/3] border border-[#D5DCE4]/70">
              {!imageFailed ? (
                <img
                  src={COACHING_IMAGE_URL}
                  alt="Senior African leader guiding emerging professionals during a strategy and leadership mentoring session"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FAF6F0] via-[#EFEAE2] to-[#E6F2F9] p-6 text-center">
                  <span className="font-display text-sm font-semibold text-[#4A5A6D]">
                    {BRAND_IDENTITY.legalName}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Soft Cream Rounded Inquiry Form */}
          <div className="lg:col-span-7 flex">
            <div className="soft-panel w-full rounded-[32px] bg-[#FAF6F0] p-8 sm:p-10 border border-[#D5DCE4]/70">
              {submittedRecord ? (
                <div className="space-y-6">
                  <div className="border-b border-[#D5DCE4] pb-5">
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B71A9]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Inquiry summary ready</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0E2949]">
                      Thank you, {submittedRecord.fullName}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-[#4A5A6D]">
                      This preview page does not send automated emails. Copy the summary below for your correspondence.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-[#667587]">Email</dt>
                      <dd className="mt-1 font-medium text-[#0E2949] break-words">
                        {submittedRecord.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#667587]">Organisation</dt>
                      <dd className="mt-1 font-medium text-[#0E2949]">
                        {submittedRecord.organisation || 'Not specified'}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#667587]">Programme interest</dt>
                      <dd className="mt-1 font-medium text-[#0B71A9]">
                        {submittedRecord.interest}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#667587]">Message</dt>
                      <dd className="mt-1 whitespace-pre-wrap leading-relaxed text-[#4A5A6D]">
                        {submittedRecord.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#D5DCE4] pt-5">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="cta-shadow inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#0B71A9] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#085A88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2949] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Summary
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-[#D5DCE4] bg-white px-5 py-2.5 text-sm font-medium text-[#0E2949] transition-colors hover:bg-[#E6F2F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B71A9] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between">
                  <div>
                    <div className="border-b border-[#D5DCE4]/80 pb-5">
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0E2949]">
                        Partnership Inquiry
                      </h3>
                      <p className="mt-1 text-sm text-[#4A5A6D]">
                        Outline your objectives and preferred pathway.
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-sm font-medium text-[#0E2949]"
                        >
                          Full name <span className="text-[#F8712A]">*</span>
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          autoComplete="name"
                          value={values.fullName}
                          onChange={(e) => {
                            const next = e.target.value;
                            setValues((prev) => ({ ...prev, fullName: next }));
                            if (errors.fullName) {
                              setErrors((prev) => ({ ...prev, fullName: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'inquiry-name-error' : undefined}
                          className={`mt-1.5 block w-full min-h-[48px] rounded-[14px] border px-4 py-3 text-sm text-[#0E2949] placeholder:text-[#667587] focus:outline-2 focus:outline-offset-0 focus:outline-[#0B71A9] ${
                            errors.fullName ? 'border-[#B8470A] bg-[#FEF1E8]' : 'border-[#D5DCE4] bg-white hover:border-[#9EB0C4]'
                          }`}
                          placeholder="Your full name"
                        />
                        {errors.fullName && (
                          <p id="inquiry-name-error" className="mt-1.5 text-xs font-medium text-[#B8470A]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-sm font-medium text-[#0E2949]"
                        >
                          Email address <span className="text-[#F8712A]">*</span>
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => {
                            const next = e.target.value;
                            setValues((prev) => ({ ...prev, email: next }));
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                          className={`mt-1.5 block w-full min-h-[48px] rounded-[14px] border px-4 py-3 text-sm text-[#0E2949] placeholder:text-[#667587] focus:outline-2 focus:outline-offset-0 focus:outline-[#0B71A9] ${
                            errors.email ? 'border-[#B8470A] bg-[#FEF1E8]' : 'border-[#D5DCE4] bg-white hover:border-[#9EB0C4]'
                          }`}
                          placeholder="name@organisation.com"
                        />
                        {errors.email && (
                          <p id="inquiry-email-error" className="mt-1.5 text-xs font-medium text-[#B8470A]">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-org"
                          className="block text-sm font-medium text-[#0E2949]"
                        >
                          Organisation
                        </label>
                        <input
                          id="inquiry-org"
                          type="text"
                          autoComplete="organization"
                          value={values.organisation}
                          onChange={(e) =>
                            setValues((prev) => ({ ...prev, organisation: e.target.value }))
                          }
                          className="mt-1.5 block w-full min-h-[48px] rounded-[14px] border border-[#D5DCE4] bg-white px-4 py-3 text-sm text-[#0E2949] placeholder:text-[#667587] hover:border-[#9EB0C4] focus:outline-2 focus:outline-offset-0 focus:outline-[#0B71A9]"
                          placeholder="Company or institution"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-interest"
                          className="block text-sm font-medium text-[#0E2949]"
                        >
                          Programme interest
                        </label>
                        <select
                          id="inquiry-interest"
                          value={values.interest}
                          onChange={(e) => {
                            const next = e.target.value;
                            setValues((prev) => ({ ...prev, interest: next }));
                            onProgrammeInterestChange(next);
                          }}
                          className="mt-1.5 block w-full min-h-[48px] rounded-[14px] border border-[#D5DCE4] bg-white px-4 py-3 text-sm text-[#0E2949] hover:border-[#9EB0C4] focus:outline-2 focus:outline-offset-0 focus:outline-[#0B71A9]"
                        >
                          <option value="General Partnership">General Partnership</option>
                          {FLAGSHIP_PROGRAMMES.map((programme) => (
                            <option key={programme.id} value={programme.inquiryLabel}>
                              {programme.inquiryLabel}
                            </option>
                          ))}
                          <option value="Full Pipeline (GEEP + SSAP + LEAP)">
                            Full Pipeline (GEEP + SSAP + LEAP)
                          </option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="inquiry-message"
                          className="block text-sm font-medium text-[#0E2949]"
                        >
                          Goals and context <span className="text-[#F8712A]">*</span>
                        </label>
                        <textarea
                          id="inquiry-message"
                          rows={5}
                          value={values.message}
                          onChange={(e) => {
                            const next = e.target.value;
                            setValues((prev) => ({ ...prev, message: next }));
                            if (errors.message) {
                              setErrors((prev) => ({ ...prev, message: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                          className={`mt-1.5 block w-full rounded-[14px] border px-4 py-3 text-sm leading-relaxed text-[#0E2949] placeholder:text-[#667587] focus:outline-2 focus:outline-offset-0 focus:outline-[#0B71A9] ${
                            errors.message ? 'border-[#B8470A] bg-[#FEF1E8]' : 'border-[#D5DCE4] bg-white hover:border-[#9EB0C4]'
                          }`}
                          placeholder="Describe your workforce group or partnership priorities."
                        />
                        {errors.message && (
                          <p id="inquiry-message-error" className="mt-1.5 text-xs font-medium text-[#B8470A]">
                            {errors.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="cta-shadow inline-flex min-h-[48px] items-center justify-center whitespace-nowrap shrink-0 rounded-full bg-[#0B71A9] px-7 py-3 text-sm font-semibold text-white transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#085A88] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2949] cursor-pointer"
                    >
                      Prepare Inquiry Summary
                    </button>
                    <p className="text-xs text-[#667587]">
                      * Required fields
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
