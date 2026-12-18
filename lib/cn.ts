/** Joins conditional class names. Deliberately tiny to avoid an extra dependency. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
