"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    goatcounter?: { count: (vars?: { path?: string }) => void };
  }
}

const code = process.env.NEXT_PUBLIC_GOATCOUNTER_CODE;

// The site navigates on the client, so count.js skips its own onload count
// and each pathname change is counted here instead.
function PageCounter() {
  const pathname = usePathname();
  useEffect(() => {
    window.goatcounter?.count({ path: pathname });
  }, [pathname]);
  return null;
}

export function GoatCounter() {
  if (!code) return null;
  return (
    <>
      <Script
        src="https://gc.zgo.at/count.js"
        data-goatcounter={`https://${code}.goatcounter.com/count`}
        data-goatcounter-settings='{"no_onload":true}'
        strategy="afterInteractive"
        onLoad={() => window.goatcounter?.count({ path: location.pathname })}
      />
      <PageCounter />
    </>
  );
}
