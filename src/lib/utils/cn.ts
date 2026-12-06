/**
 * Menggabungkan class Tailwind secara aman dengan mengabaikan nilai falsy.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
	return classes.filter(Boolean).join(' ');
}
