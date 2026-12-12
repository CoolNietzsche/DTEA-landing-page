// Prefix for files in /public when the app is served under a base path (for example a preview at /preview).
// next/link adds the base path itself; plain <img> tags and CSS backgrounds do not.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}
