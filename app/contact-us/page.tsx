"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowDown, Mail, MapPin, Phone, Send } from "lucide-react";
import Input from "@/components/ui/Input";
import bg from "@/public/images/contact.jpg";
import Image from "next/image";

const contactOptions = [
  {
    label: "Call our team",
    value: "+1 (703) 930-2612",
    detail: "Speak with our care team",
    href: "tel:+17039302612",
    icon: Phone,
  },
  {
    label: "Email us",
    value: "contact@edokita.ca",
    detail: "Send us your questions",
    href: "mailto:contact@edokita.ca",
    icon: Mail,
  },
  {
    label: "Visit us",
    value: "44330 Mercure Circle, Suite 231",
    detail: "Sterling, VA 20166-3800",
    href: "https://maps.google.com/?q=44330%20Mercure%20Circle%2C%20Suite%20231%2C%20Sterling%2C%20VA%2020166-3800",
    icon: MapPin,
  },
];

export default function ContactUs() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailDraftRequested, setEmailDraftRequested] = useState(false);

  const updateField =
    (field: keyof typeof form) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: "" }));
      setEmailDraftRequested(false);
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (!form.firstName.trim()) {
      nextErrors.firstName = "First name is required.";
    }
    if (!form.lastName.trim()) {
      nextErrors.lastName = "Last name is required.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) {
      nextErrors.message = "Please enter a message.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      const subject = `Contact request from ${form.firstName.trim()} ${form.lastName.trim()}`;
      const body = [
        `Name: ${form.firstName.trim()} ${form.lastName.trim()}`,
        `Email: ${form.email.trim()}`,
        `Phone: ${form.phone.trim() || "Not provided"}`,
        "",
        form.message.trim(),
      ].join("\n");
      window.location.href = `mailto:contact@edokita.ca?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setEmailDraftRequested(true);
    }
  };

  return (
    <main className="flex-1">
      <div className="page-wrap">
        <div className="wrap">
          <div className="text">
            <h5 className="circ circ2">
              <span></span> Let&apos;s work together
            </h5>
            <h1 id="contact-title">Get in touch</h1>
          </div>
          <div className="inner"></div>
          <Image src={bg} className="w-full h-full" alt="bg" />
        </div>
      </div>
      <section
        id="contact-options"
        aria-labelledby="contact-title"
        className="wrap mx-auto px-4 py-16 sm:px-6 sm:py-20 grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <div className="mb-9">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Reach us
          </p>

          <p className="mb-8 text-sm">
            We’re here to support you every step of the way. If you’re a patient
            or family member currently receiving (or considering) our personal
            care and medical services, please feel free to share any special
            requests, scheduling preferences, or unique needs in your message.
          </p>
          <div className="grid gap-4 md:grid-cols-1">
            {contactOptions.map(
              ({ label, value, detail, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Visit us" ? "_blank" : undefined}
                  rel={label === "Visit us" ? "noopener noreferrer" : undefined}
                  className="group flex flex-row rounded-[24px] border border-[#e5edf2] bg-white p-3 shadow-[0_12px_35px_rgba(23,45,58,0.045)] transition duration-200 hover:-translate-y-1 hover:border-[#c5e5f4] hover:shadow-[0_18px_45px_rgba(23,45,58,0.09)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-3 items-center gap-4"
                >
                  <span className="size-12 items-center justify-center rounded-2xl flex bg-primary-foreground text-primary text-center">
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.8}
                    />
                  </span>
                  <span className="flex items-start justify-between gap-3">
                    <span>
                      <span className="block text-sm font-medium text-[#63727b]">
                        {label}
                      </span>
                      <span className="mt-1 block break-words text-lg font-semibold tracking-[-0.03em] text-[#1d3948]">
                        {value}
                      </span>
                      <span className="mt-1 block text-sm text-[#63727b]">
                        {detail}
                      </span>
                    </span>
                  </span>
                </a>
              ),
            )}
          </div>
        </div>
        <div className="rounded-[28px] border border-[#e5edf2] bg-white p-6 shadow-[0_18px_50px_rgba(23,45,58,0.08)] sm:p-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Send us a message
          </p>
          <h2 className="mb-2 text-3xl font-semibold tracking-[-0.04em] text-[#1d3948]">
            How can we help?
          </h2>
          <p className="mb-7 text-sm text-[#63727b]">
            Share a few details and our care team will get back to you.
          </p>
          <p className="mb-6 text-xs leading-relaxed text-[#63727b]">
            Fields marked{" "}
            <span className="font-semibold text-[#d14d4d]">*</span> are
            required. Please don’t include sensitive health or payment
            information.
          </p>

          {emailDraftRequested ? (
            <div
              role="status"
              className="mb-6 rounded-2xl border border-[#bce3ca] bg-[#effaf3] px-4 py-3 text-sm font-medium text-[#257245]"
            >
              Your email app should open with a draft. Please send it there to
              contact our team.
            </div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid gap-x-4 sm:grid-cols-2">
              <Input
                label="First name"
                name="firstName"
                value={form.firstName}
                onChange={updateField("firstName")}
                error={errors.firstName}
                autoComplete="given-name"
                placeholder="First name"
                required
              />
              <Input
                label="Last name"
                name="lastName"
                value={form.lastName}
                onChange={updateField("lastName")}
                error={errors.lastName}
                autoComplete="family-name"
                placeholder="Last name"
                required
              />
            </div>

            <div className="grid gap-x-4 sm:grid-cols-2">
              <Input
                label="Email address"
                name="email"
                type="email"
                value={form.email}
                onChange={updateField("email")}
                error={errors.email}
                autoComplete="email"
                placeholder="Email address"
                required
              />
              <Input
                label="Phone number"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={updateField("phone")}
                autoComplete="tel"
                placeholder="Phone number"
              />
            </div>

            <div className="mb-5">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-[#294453]"
              >
                How can we help?
                <span aria-hidden="true" className="ml-1 text-[#d14d4d]">
                  *
                </span>
                <span className="sr-only"> (required)</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={updateField("message")}
                className={`block min-h-36 w-full resize-y rounded-xl border bg-[#fbfdfe] px-4 py-3 text-base text-[#1d3948] outline-none transition placeholder:text-[#96a5ad] focus:bg-white focus:ring-4 ${
                  errors.message
                    ? "border-[#d14d4d] focus:border-[#d14d4d] focus:ring-[#d14d4d]/10"
                    : "border-[#d8e3e9] focus:border-primary focus:ring-[#0796da]/10"
                }`}
                placeholder="Tell us what you need help with"
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "message-error" : undefined}
                required
              />
              {errors.message ? (
                <span
                  id="message-error"
                  role="alert"
                  className="mt-2 block text-sm text-[#b42318]"
                >
                  {errors.message}
                </span>
              ) : null}
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0276ae] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto"
            >
              Send message
              <Send aria-hidden="true" className="size-4" />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
