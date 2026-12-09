"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Toolbar, ToolbarLink } from "@ui-sdk/react/toolbar";
import { useShortcut } from "@ui-sdk/react/shortcuts";
import { useSound } from "@bruceblay/materia-ui";
import { ContentKeys } from "@/components/content-keys";

export const MENU = [
  { href: "/", label: "Status", hint: "Summary" },
  { href: "/equip", label: "Equip", hint: "Experience" },
  { href: "/materia", label: "Materia", hint: "Skills" },
  { href: "/items", label: "Item", hint: "Projects" },
  { href: "/journal", label: "Journal", hint: "Writing" },
  { href: "/config", label: "Config", hint: "Settings" },
  { href: "/save", label: "Save", hint: "Contact" },
] as const;

const WIDE = "(min-width: 901px)";

function subscribeWide(onChange: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useWide() {
  return useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
}

function scrollContent(by: number) {
  const main = document.getElementById("content");
  main?.scrollBy({ top: by * main.clientHeight * 0.8, behavior: "smooth" });
}

export function MenuNav({ showJournal = true }: { showJournal?: boolean }) {
  // A background revalidation of the home page renders it as "/index".
  const raw = usePathname();
  const pathname = raw === "/index" ? "/" : raw;
  const { play } = useSound();
  const wide = useWide();
  const navRef = useRef<HTMLElement>(null);

  const items = () => [
    ...(navRef.current?.querySelectorAll<HTMLElement>(".menu-link") ?? []),
  ];
  const currentIndex = () =>
    Math.max(
      0,
      items().findIndex((el) => el.hasAttribute("data-current")),
    );
  const outsideMenu = () => !navRef.current?.contains(document.activeElement);
  const idle = () => {
    const active = document.activeElement;
    return !active || active === document.body;
  };

  const focusCurrent = () => items()[currentIndex()]?.focus();

  // The hand already rests on the current page, so the first arrow press moves it, like the game.
  const step = (by: number) => {
    const list = items();
    list[(currentIndex() + by + list.length) % list.length]?.focus();
  };

  useShortcut("arrowdown arrowright", () => step(1), {
    when: () => outsideMenu() && idle(),
    allowInInput: false,
  });
  useShortcut("arrowup arrowleft", () => step(-1), {
    when: () => outsideMenu() && idle(),
    allowInInput: false,
  });
  useShortcut(
    "enter",
    () => {
      play("confirm");
      focusCurrent();
    },
    { when: idle, allowInInput: false },
  );
  useShortcut("escape", () => {
    focusCurrent();
    play("cancel");
  });
  useShortcut("pagedown", () => scrollContent(1), { allowInInput: false });
  useShortcut("pageup", () => scrollContent(-1), { allowInInput: false });

  useEffect(() => {
    document.getElementById("content")?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <nav aria-label="Main menu" className="menu-nav" ref={navRef}>
      <ContentKeys wide={wide} />
      <Toolbar
        aria-label="Main menu"
        orientation={wide ? "vertical" : "horizontal"}
        className="menu-toolbar"
      >
        {MENU.filter((item) => showJournal || item.href !== "/journal").map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <ToolbarLink
              key={item.href}
              render={<Link href={item.href} />}
              className="mako-list-item menu-link"
              aria-current={active ? "page" : undefined}
              data-current={active ? "" : undefined}
              onClick={() => play("confirm")}
            >
              <span>{item.label}</span>
              <span className="menu-hint">{item.hint}</span>
            </ToolbarLink>
          );
        })}
      </Toolbar>
    </nav>
  );
}
