/**
 * By default, Remix will handle hydrating your app on the client for you.
 * You are free to delete this file if you'd like to, but if you ever want it revealed again, you can run `npx remix reveal` ✨
 * For more information, see https://remix.run/file-conventions/entry.client
 */

import { HydratedRouter } from "react-router/dom";
import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";

// Page addresses are lowercase. The static host is case-sensitive, so /About-Us style links
// are sent to the real page. Addresses that carry an id or token are left exactly as typed.
const CASE_SENSITIVE = /^\/(admin|auth|order|payment-success|payment-failed|learning|read-book|reset-password)(\/|$)/i;
const { pathname, search, hash } = window.location;
if (pathname !== pathname.toLowerCase() && !CASE_SENSITIVE.test(pathname)) {
  window.location.replace(pathname.toLowerCase() + search + hash);
}

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>
  );
});
