"use client";
import { CalendarDays, Menu } from "lucide-react";
import Image from "next/image";
import Button from "../ui/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
const navigation = [
  { label: "About Us", href: "#" },
  { label: "Services", href: "#" },
  { label: "Health Articles", href: "#" },
  { label: "Our approach", href: "#" },
  { label: "Contact Us", href: "/contact-us" },
];

function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [toggle, settoggle] = useState(false);
  const [sticky, setSticky] = useState(false);
  const toggleClick = (isFalse: boolean) => {
    if (isFalse) {
      setActive(false);
      settoggle(false);
    } else {
      setActive(!active);
      settoggle(!toggle);
    }
  };
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);
  useEffect(() => {
    window.addEventListener(
      "scroll",
      function (event) {
        if (this.scrollY > 1) {
          setSticky(true);
        } else {
          setSticky(false);
        }
      },
      false,
    );
  }, []);
  return (
    <>
      <div className={`header ${sticky && "sticky"}`}>
        <div className="wrap">
          <Link
            href="/"
            className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168f78]"
            aria-label="EDokita home"
          >
            <Image
              src="/images/logo.png"
              alt="EDokita logo"
              width={180}
              height={90}
              priority
              className="h-auto w-[112px] sm:w-[140px]"
            />
          </Link>
          <div className={`ul-nav ul-nav1 ${active ? "show" : ""}`}>
            {navigation.map(({ label, href }) => {
              const isActive = href !== "#" && pathname === href;

              return (
                <a
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-full px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? "bg-primary-foreground text-primary"
                      : "text-[#515b56]"
                  }`}
                  key={label}
                >
                  {label}
                </a>
              );
            })}
            <a href="/book-appointment">
              <Button label="Book Appointment" type="" />
            </a>
          </div>
        </div>
      </div>
      <div
        className={`toggle-menu ${toggle ? "switch" : ""}`}
        onClick={() => toggleClick(false)}
      >
        <div></div>
        <div></div>
        <div></div>
      </div>
    </>
  );
}

export default Header;
