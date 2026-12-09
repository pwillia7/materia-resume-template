"use client";

import { useEffect } from "react";
import { useSound } from "@bruceblay/materia-ui";

// Same targets as materia-ui's autoCursorSound, plus the main menu links.
const CURSOR_SELECTOR = [
  ".menu-link",
  '.mako-command-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-menu-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-select-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-combobox-item:not([data-disabled]):not([aria-disabled="true"])',
  ".mako-tabs-tab:not(:disabled)",
  ".mako-accordion-trigger:not(:disabled)",
  ".mako-pagination-btn:not(:disabled):not([data-disabled])",
  ".mako-navmenu-link",
  ".mako-radio:not([data-disabled])",
  ".mako-button:not(:disabled)",
].join(", ");

// Keyboard moves also land on plain links and controls in the page, so they blip too.
// Hover stays limited to menu-style items, or reading the journal list would chatter.
const FOCUS_SELECTOR = [
  CURSOR_SELECTOR,
  "#content a[href]",
  ".mako-switch",
  '#content input[type="range"]',
].join(", ");

// How recently a key must have been pressed for a focus move to count as the person's.
const USER_WINDOW_MS = 250;

/**
 * Plays the cursor blip only for moves the person made. Browsers also move focus and
 * hover on their own (restoring focus when a tab comes back, content loading under a
 * still mouse), and those stay silent.
 */
export function CursorSounds() {
  const { play } = useSound();

  useEffect(() => {
    let lastKey = 0;
    let focused: Element | null = null;
    let hovered: Element | null = null;

    const cursorTarget = (
      target: EventTarget | null,
      selector = CURSOR_SELECTOR,
    ) => (target instanceof Element ? target.closest(selector) : null);

    const onKey = () => {
      lastKey = performance.now();
    };
    // Focus moved by a key press the person just made (Tab, arrows), not focus the
    // browser restored when the tab came back.
    const onFocus = (event: FocusEvent) => {
      const target = cursorTarget(event.target, FOCUS_SELECTOR);
      if (!target || target === focused) return;
      focused = target;
      if (
        performance.now() - lastKey < USER_WINDOW_MS &&
        target.matches(":focus-visible")
      )
        play("cursor");
    };
    // Hover driven by the mouse actually moving, so content loading under a still
    // pointer stays quiet.
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = cursorTarget(event.target);
      if (target === hovered) return;
      hovered = target;
      if (target) play("cursor");
    };

    window.addEventListener("keydown", onKey, true);
    document.addEventListener("focusin", onFocus, true);
    document.addEventListener("pointermove", onMove, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.removeEventListener("focusin", onFocus, true);
      document.removeEventListener("pointermove", onMove, true);
    };
  }, [play]);

  return null;
}
