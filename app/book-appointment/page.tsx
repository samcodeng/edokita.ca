"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Send, CalendarDays, Clock3, X } from "lucide-react";
import Input from "@/components/ui/Input";
import { DayPicker } from "react-day-picker";
import nurse from "@/public/images/edokita-nurse.png";
import bg from "@/public/images/h-bg-1.jpg";
import Image from "next/image";

const appointmentInputClassName =
  "block min-h-12 w-full rounded-xl border border-[#d8e3e9] bg-[#fbfdfe] px-4 py-3 text-base text-[#1d3948] outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-[#0796da]/10";

function formatDateValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatAppointmentDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export default function ContactUs() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    time: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailDraftRequested, setEmailDraftRequested] = useState(false);

  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [today, setToday] = useState<Date | undefined>();
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [dateError, setDateError] = useState(false);
  const dateDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dateDialogRef.current;
    if (!dialog) return;

    if (isDatePickerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isDatePickerOpen && dialog.open) {
      dialog.close();
    }
  }, [isDatePickerOpen]);

  const updateField =
    (field: keyof typeof form) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: "" }));
      setEmailDraftRequested(false);
    };

  const openDatePicker = () => {
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    setToday(currentDate);
    setIsDatePickerOpen(true);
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
    if (!form.time) {
      nextErrors.time = "Choose a preferred time.";
    }
    if (!form.message.trim()) {
      nextErrors.message = "Please enter a message.";
    }

    setErrors(nextErrors);
    setDateError(!selectedDate);
    if (Object.keys(nextErrors).length === 0 && selectedDate) {
      const subject = `Contact request from ${form.firstName.trim()} ${form.lastName.trim()}`;
      const body = [
        `Name: ${form.firstName.trim()} ${form.lastName.trim()}`,
        `Email: ${form.email.trim()}`,
        `Phone: ${form.phone.trim() || "Not provided"}`,
        `Preferred date: ${formatAppointmentDate(selectedDate)}`,
        `Preferred time: ${form.time}`,
        "",
        form.message.trim(),
      ].join("\n");
      window.location.href = `mailto:soteriahhc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setEmailDraftRequested(true);
    }
  };

  return (
    <main className="flex-1">
      <div className="page-wrap">
        <div className="wrap">
          <div className="text">
            <h5 className="circ">
              <span></span> Let&apos;s work together
            </h5>
            <h1 id="contact-title">Book an appointment</h1>
          </div>
          <div className="inner"></div>
          <Image src={bg} className="w-full h-full" alt="bg" />
        </div>
      </div>
      <section
        id="contact-options"
        aria-labelledby="contact-title"
        className="wrap mx-auto px-4 py-12 flex items-center justify-center"
      >
        <div className="rounded-[28px] border border-[#e5edf2] bg-white p-6 shadow-[0_18px_50px_rgba(23,45,58,0.08)] sm:p-8 max-w-[600px]">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Appointmet details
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

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-date"
                  className="mb-2 block text-sm font-medium text-[#294453]"
                >
                  Preferred date
                  <span aria-hidden="true" className="ml-1 text-[#d14d4d]">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </label>
                <input
                  type="hidden"
                  name="date"
                  value={selectedDate ? formatDateValue(selectedDate) : ""}
                />
                <button
                  id="booking-date"
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={isDatePickerOpen}
                  aria-controls="booking-date-dialog"
                  onClick={openDatePicker}
                  aria-describedby={
                    dateError && !selectedDate
                      ? "booking-date-error"
                      : undefined
                  }
                  className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border bg-[#fbfdfe] px-4 py-3 text-left outline-none transition focus:bg-white focus:ring-4 ${
                    dateError && !selectedDate
                      ? "border-[#d14d4d] focus:border-[#d14d4d] focus:ring-[#d14d4d]/10"
                      : "border-[#d8e3e9] focus:border-primary focus:ring-[#0796da]/10"
                  }`}
                >
                  <span
                    className={
                      selectedDate ? "text-[#1d3948]" : "text-[#96a5ad]"
                    }
                  >
                    {selectedDate
                      ? formatAppointmentDate(selectedDate)
                      : "Choose a date"}
                  </span>
                  <CalendarDays
                    size={18}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />
                </button>
                {dateError && !selectedDate && (
                  <p
                    id="booking-date-error"
                    role="alert"
                    className="mt-2 text-sm text-[#b42318]"
                  >
                    Choose a preferred date to continue.
                  </p>
                )}
                <dialog
                  id="booking-date-dialog"
                  ref={dateDialogRef}
                  aria-labelledby="booking-date-title"
                  className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-2xl border border-[#e5edf2] bg-white p-0 text-[#1d3948] shadow-2xl backdrop:bg-slate-950/50"
                  onClose={() => setIsDatePickerOpen(false)}
                  onClick={(event) => {
                    if (event.target === event.currentTarget) {
                      setIsDatePickerOpen(false);
                    }
                  }}
                >
                  <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                    <div>
                      <h2
                        id="booking-date-title"
                        className="font-semibold text-slate-900"
                      >
                        Choose a date
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Select your preferred appointment date.
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Close calendar"
                      onClick={() => setIsDatePickerOpen(false)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <X size={20} aria-hidden="true" />
                    </button>
                  </div>
                  {today ? (
                    <DayPicker
                      mode="single"
                      today={today}
                      selected={selectedDate}
                      onSelect={(date) => {
                        if (!date) return;
                        setSelectedDate(date);
                        setDateError(false);
                        setIsDatePickerOpen(false);
                      }}
                      disabled={{ before: today }}
                      weekStartsOn={1}
                      showOutsideDays
                      className="relative p-4"
                      classNames={{
                        months: "flex flex-col",
                        month: "space-y-4",
                        month_caption:
                          "relative flex h-10 items-center justify-center",
                        caption_label: "text-sm font-semibold text-[#1d3948]",
                        nav: "absolute inset-x-2 top-1 flex items-center justify-between",
                        button_previous:
                          "inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#63727b] transition hover:bg-[#f1f7fa] hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        button_next:
                          "inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#63727b] transition hover:bg-[#f1f7fa] hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        month_grid: "w-full border-collapse",
                        weekdays: "flex",
                        weekday:
                          "flex-1 py-2 text-center text-xs font-medium text-[#71818a]",
                        week: "mt-1 flex w-full",
                        day: "relative flex h-11 flex-1 items-center justify-center p-0 text-center",
                        day_button:
                          "mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border-0 bg-transparent text-sm text-[#294453] transition hover:bg-[#f1f7fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        selected:
                          "[&>button]:bg-primary [&>button]:font-semibold [&>button]:text-white [&>button]:hover:bg-[#0276ae]",
                        today: "[&>button]:font-bold [&>button]:text-primary",
                        outside: "[&>button]:text-[#b5c1c7]",
                        disabled:
                          "[&>button]:cursor-not-allowed [&>button]:text-[#cbd4d9] [&>button]:hover:bg-transparent",
                      }}
                    />
                  ) : null}
                </dialog>
              </div>
              <div>
                <label
                  htmlFor="booking-time"
                  className="mb-2 block text-sm font-medium text-[#294453]"
                >
                  Preferred time
                  <span aria-hidden="true" className="ml-1 text-[#d14d4d]">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </label>
                <div className="relative">
                  <Clock3
                    size={16}
                    className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-time"
                    name="time"
                    type="time"
                    value={form.time}
                    onChange={updateField("time")}
                    aria-invalid={errors.time ? true : undefined}
                    aria-describedby={
                      errors.time ? "booking-time-error" : undefined
                    }
                    className={`${appointmentInputClassName} pr-11 ${
                      errors.time
                        ? "border-[#d14d4d] focus:border-[#d14d4d] focus:ring-[#d14d4d]/10"
                        : ""
                    }`}
                    required
                  />
                </div>
                {errors.time ? (
                  <p
                    id="booking-time-error"
                    role="alert"
                    className="mt-2 text-sm text-[#b42318]"
                  >
                    {errors.time}
                  </p>
                ) : null}
              </div>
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
                aria-label="How can we help?"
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
              Book appointment
              <Send aria-hidden="true" className="size-4" />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
