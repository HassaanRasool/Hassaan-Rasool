import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to combine Tailwind class names.
 * @param {...(string|boolean|undefined|null|object)} inputs
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
