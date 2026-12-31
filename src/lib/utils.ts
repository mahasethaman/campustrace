import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges Tailwind CSS class names safely.
 *
 * clsx combines conditional class strings into one string.
 * twMerge resolves Tailwind conflicts (e.g. "p-2 p-4" → "p-4").
 * Together they let you write clean, conditional className props.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
