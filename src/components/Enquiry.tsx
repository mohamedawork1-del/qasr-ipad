import { useId, useRef, useState, type FormEvent } from 'react';
import type { Dict, Lang } from '../i18n';
import { media } from '../media';

type Errors = Partial<Record<'name' | 'email' | 'consent', string>>;

/**
 * DEMO enquiry form. Nothing is transmitted or stored: there is no action, no fetch,
 * and submitted values live only in component state until the page is left.
 */
export default function Enquiry({ t, lang }: { t: Dict; lang: Lang }) {
  const e = t.enquiry;
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const id = (k: string) => `${uid}-${k}`;

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const name = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    const consent = fd.get('consent') === 'on';
    const next: Errors = {};
    if (!name) next.name = e.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = e.errEmail;
    if (!consent) next.consent = e.errConsent;
    setErrors(next);
    const firstInvalid = (['name', 'email', 'consent'] as const).find((k) => next[k]);
    if (firstInvalid) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      });
      return;
    }
    setSubmittedName(name);
    requestAnimationFrame(() => successRef.current?.focus());
  };

  const reset = () => {
    setSubmittedName(null);
    setErrors({});
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[name="name"]')?.focus());
  };

  const hasErrors = Object.keys(errors).length > 0;
  const describe = (k: keyof Errors) => (errors[k] ? id(`${k}-err`) : undefined);

  return (
    <section id="enquire" className="enquiry" aria-labelledby="enquiry-title">
      <img className="enquiry__bg" src={media.images.sunset} alt="" loading="lazy" decoding="async" />
      <div className="enquiry__shade" aria-hidden="true" />
      <div className="container enquiry__inner">
        <div className="enquiry__intro">
          <p className="eyebrow">{e.eyebrow}</p>
          <h2 id="enquiry-title" className="section-title section-title--light">
            {e.title}
          </h2>
        </div>

        <div className="enquiry__card">
          <p className="demo-banner" role="note" id={id('demo')}>
            <span className="demo-banner__tag">DEMO</span>
            {e.demoBanner}
          </p>

          {submittedName ? (
            <div className="enquiry__success" ref={successRef} tabIndex={-1} role="status">
              <p>{e.success(submittedName)}</p>
              <button type="button" className="btn btn--ghost-dark" onClick={reset}>
                {e.reset}
              </button>
            </div>
          ) : (
            <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby={id('demo')}>
              {hasErrors && (
                <p className="form-summary" ref={summaryRef} role="alert">
                  {e.errSummary}
                </p>
              )}
              <div className="field">
                <label htmlFor={id('name')}>
                  {e.name} <span className="req">({e.required})</span>
                </label>
                <input
                  id={id('name')}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={!!errors.name}
                  aria-describedby={describe('name')}
                />
                {errors.name && (
                  <p className="field__err" id={id('name-err')}>
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor={id('email')}>
                    {e.email} <span className="req">({e.required})</span>
                  </label>
                  <input
                    id={id('email')}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    dir="ltr"
                    required
                    aria-invalid={!!errors.email}
                    aria-describedby={describe('email')}
                  />
                  {errors.email && (
                    <p className="field__err" id={id('email-err')}>
                      {errors.email}
                    </p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor={id('phone')}>{e.phone}</label>
                  <input id={id('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" />
                </div>
              </div>
              <div className="field">
                <label htmlFor={id('interest')}>{e.interest}</label>
                <select id={id('interest')} name="interest" defaultValue="0" key={lang}>
                  {e.interests.map((label, i) => (
                    <option key={i} value={String(i)}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor={id('message')}>{e.message}</label>
                <textarea id={id('message')} name="message" rows={3} />
              </div>
              <div className="field field--check">
                <input
                  id={id('consent')}
                  name="consent"
                  type="checkbox"
                  aria-invalid={!!errors.consent}
                  aria-describedby={describe('consent')}
                />
                <label htmlFor={id('consent')}>{e.consent}</label>
                {errors.consent && (
                  <p className="field__err" id={id('consent-err')}>
                    {errors.consent}
                  </p>
                )}
              </div>
              <button type="submit" className="btn btn--gold">
                {e.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
