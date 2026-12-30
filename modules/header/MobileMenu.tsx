"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import type { NavItem } from "@/config/site";

/**
 * Mobile / tablet drawer (≤ 1020px).
 * Slides in from the right; supports expandable groups with selectable child links.
 * Single-level pages (no `children`) are shown without a chevron arrow.
 */
export default function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const path = usePathname();

  // Close drawer when the route changes
  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [path]);

  // Lock scroll + Esc close while open
  useEffect(() => {
    if (!open) return;
    document.body.classList.add("lock");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("lock");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => {
    const base = href.split(/[?#]/)[0];
    return base === "/" ? path === "/" : path.startsWith(base);
  };

  return (
    <>
      {/* Hamburger — visible only ≤ 1020px */}
      <button
        type="button"
        className="grid size-10 place-items-center rounded-lg text-[26px] text-navy min-[1021px]:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name={open ? "x" : "menu"} />
      </button>

      {/* Dimmed backdrop */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[70] bg-black/50 transition-opacity duration-300 min-[1021px]:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Right-side drawer */}
      <aside
        id="mobile-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed top-0 right-0 z-[80] flex h-full w-[85vw] max-w-[360px] flex-col bg-white shadow-[-20px_0_60px_rgba(15,23,42,.25)] transition-transform duration-300 ease-out min-[1021px]:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="flex shrink-0 items-center justify-end px-5 pt-5 pb-2">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="grid size-9 place-items-center rounded-lg text-[24px] text-navy hover:bg-[#f0f1f5]"
          >
            <Icon name="x" />
          </button>
        </div>

        {/* Scrollable nav */}
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5">
          <ul>
            {items.map((item) => {
              const hasChildren = !!item.children?.length;
              const isOpen = expanded === item.label;
              const active = isActive(item.href);

              return (
                <li key={item.label} className="border-b border-line">
                  {hasChildren ? (
                    <>
                      {/* Parent row — toggles the dropdown, does not navigate */}
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                        className={`flex w-full items-center justify-between py-4 text-left text-[15px] font-bold tracking-[.04em] uppercase ${
                          active ? "text-brand" : "text-navy"
                        }`}
                      >
                        {item.label}
                        <Icon
                          name="chevR"
                          className={`text-[16px] transition-transform duration-200 ${
                            isOpen ? "rotate-90 text-brand" : "text-muted"
                          }`}
                        />
                      </button>

                      {/* Selectable child links — with subtle chevron */}
                      <div
                        className={`grid overflow-hidden transition-all duration-300 ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <ul className="min-h-0 grid gap-0.5 pb-3 pl-2">
                          {item.children!.map((c) => (
                            <li key={c.label}>
                              <AppLink
                                href={c.href}
                                onClick={() => {
                                  setOpen(false);
                                  setExpanded(null);
                                }}
                                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors hover:bg-brand-soft hover:text-brand ${
                                  isActive(c.href) ? "text-brand" : "text-[#5d6579]"
                                }`}
                              >
                                {c.label}
                                <Icon name="chevR" className="text-[14px] opacity-40" />
                              </AppLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    /* Single-level link — NO chevron arrow */
                    <AppLink
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`block py-4 text-[15px] font-bold tracking-[.04em] uppercase transition-colors hover:text-brand ${
                        active ? "text-brand" : "text-navy"
                      }`}
                    >
                      {item.label}
                    </AppLink>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom: CTA + logo */}
        <div className="shrink-0 border-t border-line bg-white px-5 py-6">
          <Button
            href="/contact"
            size="xl"
            onClick={() => setOpen(false)}
            className="w-full !justify-center !rounded-lg !bg-[#a41e22] !text-[14px] !font-bold hover:!bg-[#8a181c]"
          >
            <Icon name="mail" className="text-[16px]" /> Get a Free Consultation
          </Button>

          <div className="mt-6 flex flex-col items-center gap-2 text-center">
            <Logo />
            {/* <span className="text-[11px] leading-[1.3] font-semibold text-muted">
              Engineering cleaner, safer &amp;
              <br />
              more sustainable operations
            </span> */}
          </div>
        </div>
      </aside>
    </>
  );
}