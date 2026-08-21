/*
 * Parsed field by field rather than with `new Date(iso)`, which reads a bare
 * date string as UTC midnight and renders the previous day west of Greenwich.
 */
export function formatDate(iso: string): string {
	const [year, month, day] = String(iso).split('-').map(Number);
	const date = new Date(year!, (month ?? 1) - 1, day ?? 1);
	if (Number.isNaN(date.getTime())) return iso;
	return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
