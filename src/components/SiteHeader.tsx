"use client"; // The menu button needs state, so this component also runs in the browser.

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

// They start with "/" so they also work from a project page.
const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader({ name }: { name: string }): ReactNode {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = (): void => setIsOpen(false);

  // While the menu is open, Escape closes it from anywhere on the page.
  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent): void {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      menuButton.current?.focus();
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="border-b border-line">
      <nav
        aria-label="Main"
        className="page-width flex flex-wrap items-center justify-between gap-x-space-5 py-3.5"
      >
        <Link
          href="/"
          onClick={close}
          className="inline-flex min-h-11 items-center font-bold hover:text-accent"
        >
          {name}
        </Link>
        <button
          ref={menuButton}
          type="button"
          aria-expanded={isOpen}
          aria-controls="menu"
          onClick={() => setIsOpen(!isOpen)}
          className="min-h-11 cursor-pointer rounded-control border border-line-strong px-space-4 text-meta font-semibold transition-colors hover:bg-surface tablet:hidden"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
        {/*
         * One list for both layouts: a column under the button on phones, a row from 681px.
         * Plain <a>, not <Link>: Link scrolls to a section but leaves the keyboard in the header.
         */}
        <ul
          id="menu"
          className={`${isOpen ? "flex" : "hidden"} w-full flex-col pt-4.5 text-lead font-semibold tablet:flex tablet:w-auto tablet:flex-row tablet:gap-space-6 tablet:pt-0 tablet:text-meta tablet:font-medium`}
        >
          {links.map(({ href, label }) => (
            <li key={href} className="border-t border-line tablet:border-t-0">
              <a
                href={href}
                onClick={close}
                className="flex min-h-11 items-center py-space-3 hover:text-accent tablet:py-0"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
