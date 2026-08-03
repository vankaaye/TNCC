const PLAY_OPTIONS = [
  "Senior Men's Cricket",
  "Senior Women's Cricket",
  "Junior Cricket (U10–U17)",
  "Cricket Blast (Ages 5–8)",
  "Social / T20",
  "Not sure yet",
];

const EXPERIENCE_OPTIONS = [
  "Beginner — never played",
  "Casual — played socially",
  "Club cricket",
  "Representative level",
];

const fieldClass =
  "w-full rounded-md border border-navy/15 bg-offwhite px-4 py-3 text-[15px] text-navy outline-none transition-colors placeholder:text-navy/40 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/30";

const labelClass =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-navy/70";

export default function JoinForm() {
  return (
    <div className="rounded-xl border-t-4 border-gold bg-white p-7 shadow-card sm:p-9">
      <h3 className="font-display text-3xl leading-none tracking-wide text-navy">
        Express Your Interest
      </h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-navy/65">
        Fill in your details and a club committee member will get back to you with
        training times, fees, and next steps.
      </p>

      <form
        action="https://formspree.io/f/YOUR_FORM_ID"
        method="POST"
        className="mt-7 space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="firstName">
              First Name
            </label>
            <input
              className={fieldClass}
              id="firstName"
              name="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="Jack"
              required
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="lastName">
              Last Name
            </label>
            <input
              className={fieldClass}
              id="lastName"
              name="lastName"
              type="text"
              autoComplete="family-name"
              placeholder="Singh"
              required
            />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="email">
            Email Address
          </label>
          <input
            className={fieldClass}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            Phone Number
          </label>
          <input
            className={fieldClass}
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="0400 000 000"
            required
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="playing">
            I Want to Play
          </label>
          <select className={fieldClass} id="playing" name="playing" defaultValue="" required>
            <option value="" disabled>
              Select a program
            </option>
            {PLAY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="experience">
            Experience Level
          </label>
          <select
            className={fieldClass}
            id="experience"
            name="experience"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select your experience
            </option>
            {EXPERIENCE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <input type="hidden" name="_subject" value="New TNCC expression of interest" />
        {/* Formspree honeypot — bots fill it in, humans never see it. */}
        <input type="text" name="_gotcha" tabIndex={-1} aria-hidden="true" className="hidden" />

        <button
          type="submit"
          className="w-full rounded-md bg-navy px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-clubblue"
        >
          Send My Expression of Interest
        </button>

        <p className="text-center text-xs text-navy/50">
          We&apos;ll only use your details to talk cricket. No spam, ever.
        </p>
      </form>
    </div>
  );
}
