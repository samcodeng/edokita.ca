import { Mail } from "lucide-react";
import Image from "next/image";
import bg from "@/public/images/h-bg.jpg";

export default function Newsletter() {
  return (
    <section
      aria-labelledby="newsletter-title"
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="relative wrap mx-auto overflow-hidden rounded-[32px] border border-[#dcebf1] bg-[#f3faff] shadow-[0_24px_70px_rgba(23,73,93,0.08)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14 relative">
            <div className="relative z-20">
              <h5 className="circ circ3 mb-4">
                <span></span> Newsletter
              </h5>
              <h2
                id="newsletter-title"
                className="max-w-xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-4xl lg:text-[46px]"
              >
                Practical health insights,{" "}
                <span className="text-primary">delivered.</span>
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-white/80 sm:text-base">
                Get thoughtful wellness guidance, practical health tips, and the
                latest from EDokita.
              </p>
            </div>
            <div className="bg-[#00000050] absolute z-10 left-0 top-0 w-full h-full"></div>
            <Image
              src={bg}
              className="w-full h-full absolute top-0 left-0"
              alt="bg"
            />
          </div>

          <div className="relative flex items-center border-t border-[#dcebf1] bg-white/70 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <form className="w-full rounded-2xl border border-[#e1ebef] bg-white p-5 shadow-[0_12px_35px_rgba(23,73,93,0.07)] sm:p-7">
              <p className="mb-5 text-lg font-semibold tracking-[-0.025em] text-[#17343d]">
                Get EDokita updates in your inbox
              </p>
              <fieldset disabled className="min-w-0">
                <label
                  htmlFor="newsletter-email"
                  className="mb-2 block text-sm font-medium text-[#294953]"
                >
                  Email address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    spellCheck={false}
                    aria-describedby="newsletter-signup-note"
                    placeholder="you@example.com"
                    className="min-h-12 min-w-0 flex-1 rounded-xl border border-[#d8e5ea] bg-[#fbfdfe] px-4 py-3 text-sm text-[#17343d] outline-none placeholder:text-[#778a92] focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors disabled:cursor-not-allowed"
                  >
                    Coming soon
                  </button>
                </div>
              </fieldset>
              <p
                id="newsletter-signup-note"
                className="mt-4 text-xs leading-relaxed text-[#637982]"
              >
                Sign-ups are coming soon. Your email won&apos;t be collected or
                sent.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
