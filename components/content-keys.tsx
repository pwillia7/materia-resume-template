"use client";

import { useEffect } from "react";
import { useSound } from "@bruceblay/materia-ui";

// Everything in the page content the cursor can land on.
const ITEM_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  'input[type="range"]:not(:disabled)',
  '[role="radio"]:not([data-disabled])',
].join(", ");

type Direction = "up" | "down" | "left" | "right";

const DIRECTIONS: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
};

function contentItems(main: HTMLElement) {
  return [...main.querySelectorAll<HTMLElement>(ITEM_SELECTOR)].filter((el) => {
    if (el.closest('[inert], [aria-hidden="true"]')) return false;
    const box = el.getBoundingClientRect();
    return box.width > 4 && box.height > 4;
  });
}

/** Gap between two ranges on one axis: 0 when they overlap. */
function gap(aStart: number, aEnd: number, bStart: number, bEnd: number) {
  return Math.max(0, bStart - aEnd, aStart - bEnd);
}

/**
 * The nearest item in a direction, the way a game menu moves its cursor: distance along
 * the direction, with sideways drift counted three times as heavily so the cursor keeps
 * to its column or row.
 */
function nearest(from: DOMRect, items: HTMLElement[], direction: Direction) {
  const SLACK = 4;
  let best: HTMLElement | null = null;
  let bestScore = Infinity;
  for (const item of items) {
    const box = item.getBoundingClientRect();
    let along: number;
    let across: number;
    if (direction === "down") {
      along = box.top - from.bottom;
      across = gap(from.left, from.right, box.left, box.right);
    } else if (direction === "up") {
      along = from.top - box.bottom;
      across = gap(from.left, from.right, box.left, box.right);
    } else if (direction === "right") {
      along = box.left - from.right;
      across = gap(from.top, from.bottom, box.top, box.bottom);
    } else {
      along = from.left - box.right;
      across = gap(from.top, from.bottom, box.top, box.bottom);
    }
    if (along < -SLACK) continue;
    const score = Math.max(0, along) + across * 3;
    if (score < bestScore) {
      best = item;
      bestScore = score;
    }
  }
  return best;
}

function smooth(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

function moveTo(el: HTMLElement) {
  el.focus({ preventScroll: true });
  el.scrollIntoView({
    block: "nearest",
    inline: "nearest",
    behavior: smooth(),
  });
}

/** On desktop only #content scrolls; on phones the page does. */
function scrollPage(main: HTMLElement, wide: boolean, by: number) {
  const target = wide ? main : window;
  const height = wide ? main.clientHeight : window.innerHeight;
  target.scrollBy({ top: by * height * 0.4, behavior: smooth() });
}

/** The visible part of #content below the sticky title, as a thin line at its top. */
function viewTop(main: HTMLElement) {
  const box = main.getBoundingClientRect();
  const title = main.querySelector(".page-title")?.getBoundingClientRect();
  const top = Math.max(box.top, title ? title.bottom : box.top);
  return new DOMRect(box.left, top - 1, box.width, 0);
}

/**
 * Whether the next item is so far off-screen that jumping to it would skip text the
 * person hasn't read (a long job entry on Equip). Then the arrow scrolls instead, and
 * the cursor moves once the item comes close.
 */
function tooFar(
  next: HTMLElement,
  main: HTMLElement,
  wide: boolean,
  direction: Direction,
) {
  if (direction === "left" || direction === "right") return false;
  const top = wide ? viewTop(main).top : 0;
  const bottom = wide
    ? main.getBoundingClientRect().bottom
    : window.innerHeight;
  const box = next.getBoundingClientRect();
  const hidden = direction === "down" ? box.bottom - bottom : top - box.top;
  return hidden > (bottom - top) * 0.4;
}

function focusMenu() {
  (
    document.querySelector<HTMLElement>(".menu-link[data-current]") ??
    document.querySelector<HTMLElement>(".menu-link")
  )?.focus();
}

/**
 * Keyboard control inside the page content: arrows move the cursor between links and
 * controls by where they sit on screen, Enter selects, and the arrow toward the menu
 * returns to it. Runs in the capture phase so it can take arrow keys from widgets that
 * would otherwise act on them as soon as the cursor arrives (the theme radios).
 */
export function ContentKeys({ wide }: { wide: boolean }) {
  const { play } = useSound();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return;
      const main = document.getElementById("content");
      const nav = document.querySelector(".menu-nav");
      const active = document.activeElement as HTMLElement | null;
      if (!main || !active) return;
      const direction = DIRECTIONS[event.key];

      // From the menu into the page: the arrow that points at the content.
      if (nav?.contains(active)) {
        if (direction === (wide ? "left" : "down")) {
          event.preventDefault();
          event.stopPropagation();
          const first = nearest(viewTop(main), contentItems(main), "down");
          if (first) moveTo(first);
          else main.focus({ preventScroll: true });
        }
        return;
      }

      if (!main.contains(active)) return;

      if (event.key === "Enter") {
        if (active.getAttribute("role") === "radio") {
          event.preventDefault();
          active.click();
          play("confirm");
          return;
        }
        const href = active.getAttribute("href");
        if (active.tagName === "A" && href?.startsWith("#")) {
          // In-page jumps take the cursor with them, not just the scroll position.
          const target = document.getElementById(
            decodeURIComponent(href.slice(1)),
          );
          if (target) {
            event.preventDefault();
            target.tabIndex = -1;
            target.focus({ preventScroll: true });
            target.scrollIntoView({ block: "start", behavior: smooth() });
            history.replaceState(null, "", href);
          }
        }
        if (active.matches(ITEM_SELECTOR)) play("confirm");
        return;
      }

      if (!direction) return;
      // A slider keeps left and right for its value.
      if (
        active.matches('input[type="range"]') &&
        (direction === "left" || direction === "right")
      )
        return;

      const from =
        active === main ? viewTop(main) : active.getBoundingClientRect();
      const items = contentItems(main).filter((item) => item !== active);
      const next = nearest(from, items, direction);

      // Nothing focusable and nothing to read below: let the content scroll itself.
      if (
        !next &&
        active === main &&
        (direction === "up" || direction === "down")
      )
        return;

      event.preventDefault();
      event.stopPropagation();
      if (next && tooFar(next, main, wide, direction))
        scrollPage(main, wide, direction === "down" ? 1 : -1);
      else if (next) moveTo(next);
      else if (direction === (wide ? "right" : "up")) focusMenu();
      else if (direction === "up" || direction === "down")
        scrollPage(main, wide, direction === "down" ? 1 : -1);
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [wide, play]);

  return null;
}
