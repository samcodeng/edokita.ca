import Image from "next/image";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import footerImg from "@/public/images/footer3.png";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Our expertise", href: "#our-expertise" },
      { label: "Our approach", href: "#video-title" },
      { label: "Health insights", href: "#" },
      { label: "Get the app", href: "#" },
      { label: "Shop", href: "#" },
      { label: "Career", href: "#" },
    ],
  },
  {
    title: "Our care",
    links: [
      { label: "Lifestyle medicine", href: "#our-expertise" },
      { label: "e-Health", href: "#our-expertise" },
      { label: "Chronic pain", href: "#our-expertise" },
      { label: "Laser therapy", href: "#our-expertise" },
    ],
  },
  {
    title: "Useful links",
    links: [
      { label: "Book an appointment", href: "#get-started" },
      { label: "Free consultation", href: "#get-started" },
      { label: "Health insights", href: "#health-insights" },
      { label: "Our approach", href: "#video-title" },
      { label: "Explore our services", href: "#" },
    ],
  },
  {
    title: "Get in touch",
    links: [{ label: "Contact us", href: "/contact-us" }],
  },
];

const contactDetails = [
  {
    value: "+1 (703) 930-2612",
    href: "tel:+17039302612",
    icon: Phone,
  },
  {
    value: "contact@edokita.ca",
    href: "mailto:contact@edokita.ca",
    icon: Mail,
  },
  {
    value: "44330 Mercure Circle, Suite 231, Sterling, VA 20166-3800",
    href: "https://maps.google.com/?q=44330%20Mercure%20Circle%2C%20Suite%20231%2C%20Sterling%2C%20VA%2020166-3800",
    icon: MapPin,
  },
];

const socialLinks = [
  {
    label: "X",
    href: "#",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[13px] fill-current"
      >
        <path d="M18.901 1.153h3.68L14.54 10.02l9.45 12.827h-7.406l-5.8-7.584-6.64 7.584H.463l8.6-9.83L0 1.153h7.594l5.243 6.932zM17.61 20.59h2.039L6.486 3.293H4.298z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[15px] fill-current"
      >
        <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.57 1.6-1.57h1.7V3.12c-.29-.04-1.3-.12-2.49-.12-2.46 0-4.14 1.5-4.14 4.25V9.6H7.4v3.2h2.77V21h3.33z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[15px] fill-none stroke-current"
      >
        <rect
          x="3.25"
          y="3.25"
          width="17.5"
          height="17.5"
          rx="5.5"
          strokeWidth="1.8"
        />
        <circle cx="12" cy="12" r="4" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
];

type FooterLink = { label: string; href: string };

function FooterLinks({
  links,
  className,
}: {
  links: FooterLink[];
  className: string;
}) {
  return (
    <ul className={className}>
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            className="text-sm leading-6 text-[#343a40] transition-colors hover:text-primary active:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {label}
            {label === "Career" && (
              <span
                aria-hidden="true"
                className="ml-1 inline-flex size-5 items-center justify-center rounded-full bg-primary-foreground text-[11px] font-semibold leading-none text-primary"
              >
                0
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

function FooterContactDetails({ className }: { className: string }) {
  return (
    <address className={`${className} not-italic`}>
      {contactDetails.map(({ value, href, icon: Icon }) => (
        <a
          key={value}
          href={href}
          target={href.startsWith("https://") ? "_blank" : undefined}
          rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
          className="flex items-start gap-2.5 rounded-md text-sm leading-5 text-[#343a40] transition-colors hover:text-primary active:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Icon
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-primary"
          />
          <span className="min-w-0 break-words">{value}</span>
        </a>
      ))}
    </address>
  );
}

function FooterGroupContent({
  title,
  links,
  linkClassName,
  contactClassName,
}: {
  title: string;
  links: FooterLink[];
  linkClassName: string;
  contactClassName: string;
}) {
  return (
    <>
      <FooterLinks links={links} className={linkClassName} />
      {title === "Get in touch" ? (
        <FooterContactDetails className={contactClassName} />
      ) : null}
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap wrap2 m-auto lg:min-h-[500px] flex flex-col justify-between">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2.2fr)_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div>
            <a
              href="#hero"
              aria-label="EDokita home"
              className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168f78]"
            >
              <Image
                src="/image/logo.png"
                alt="EDokita"
                width={180}
                height={91}
                className="h-auto w-40"
              />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-6 text-[#5b6260]">
              Care and guidance to help you feel your best, every step of the
              way.
            </p>

            <ul className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full border border-[#d6d3d1] text-[#343a40] transition-colors hover:border-primary hover:bg-primary hover:text-white "
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:contents">
            {footerGroups.map(({ title, links }) => (
              <nav key={title} aria-label={title}>
                <h2 className="text-base font-semibold text-[#171b20]">
                  {title}
                </h2>
                <FooterGroupContent
                  title={title}
                  links={links}
                  linkClassName="mt-5 space-y-3"
                  contactClassName="mt-5 space-y-4"
                />
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-8 divide-y divide-[#e4e7e6] border-y border-[#e4e7e6] lg:hidden">
          {footerGroups.map(({ title, links }) => (
            <details key={title} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md text-base font-semibold text-[#171b20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                {title}
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-primary transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="pt-4">
                <FooterGroupContent
                  title={title}
                  links={links}
                  linkClassName="space-y-3"
                  contactClassName="mt-4 space-y-4"
                />
              </div>
            </details>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#d6d3d1] pt-6 text-sm text-[#737b80] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 EDokita. All rights reserved.</p>
          <a
            href="#hero"
            className="w-fit transition-colors hover:text-primary active:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
