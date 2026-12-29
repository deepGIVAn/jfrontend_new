// import { clsx } from "clsx"
// import { twMerge } from "tailwind-merge"

import clsx from "clsx"

// export function cn(...inputs) {
//   return twMerge(clsx(inputs))
// }

export const inputFloatingClasses = clsx("outline-0 peer py-4 px-0 block w-full bg-transparent border-t-transparent border-b-[1.5px] border-x-transparent border-white/60 text-sm placeholder:text-transparent focus:border-t-transparent focus:border-x-transparent focus:border-white/90 focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:pt-6 focus:pb-2 [&:not(:placeholder-shown)]:pt-6 [&:not(:placeholder-shown)]:pb-2 autofill:pt-6 autofill:pb-2");

export const labelFloatingClasses = clsx("absolute top-0 start-0 py-4 px-0 h-full text-sm truncate pointer-events-none transition ease-in duration-150 border border-transparent  origin-[0_0] text-white/80 peer-disabled:opacity-50 peer-disabled:pointer-events-none peer-focus:scale-[80%] peer-focus:translate-x-0 peer-focus:-translate-y-2 peer-focus:text-gray-500 dark:peer-focus:text-neutral-500 peer-[:not(:placeholder-shown)]:scale-[80%] peer-[:not(:placeholder-shown)]:translate-x-0 peer-[:not(:placeholder-shown)]:-translate-y-2 peer-[:not(:placeholder-shown)]:text-gray-500 dark:peer-[:not(:placeholder-shown)]:text-neutral-500");

export const headingShadowStyle = {
    textShadow: `
    0px -3.8px 36px rgba(255, 255, 255, 0.5),
    0px -0.8px 18px rgba(255, 90, 0, 0.4),
    0px 0.8px 18px rgba(0, 87, 255, 0.4)
  `,
}

export const headingShadowSecondStyle = {
  textShadow: `
    0px -3.8px 33px rgba(255, 255, 255, 0.2),
    0px -0.8px 18px rgba(255, 90, 0, 0.05),
    0px 0.8px 18px rgba(0, 87, 255, 0.05)
  `,
}

// Helper functions for validation
export function isValidName(name) {
  // Letters from any language, plus spaces, apostrophes, hyphens and dots (O'Brien, José, Dr. Tan)
  const nameRegex = /^[\p{L}\p{M}\s.'’-]{2,}$/u;
  return nameRegex.test(name.trim());
}

export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation
  return emailRegex.test(email.trim());
}

// Helper function to ensure scrolling to the bottom works properly
export function scrollToBottom(lenisInstance, offset = 0) {
  if (!lenisInstance?.current) return;

  // Get the document height
  const docHeight = Math.max(
    document.body.scrollHeight,
    document.body.offsetHeight,
    document.documentElement.clientHeight,
    document.documentElement.scrollHeight,
    document.documentElement.offsetHeight
  );

  // Scroll to the bottom with the specified offset
  lenisInstance.current.scrollTo(docHeight - window.innerHeight - offset);
}

export const formatDuration = (seconds) => {
    if (!seconds || seconds === 0) {
        return '0s';
    }

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const parts = [];

    if (hours > 0) {
        parts.push(`${hours}hr`);
    }
    if (minutes > 0) {
        parts.push(`${minutes}m`);
    }
    if (remainingSeconds > 0 || parts.length === 0) {
        parts.push(`${remainingSeconds}s`);
    }

    return parts.join(' ');
}
