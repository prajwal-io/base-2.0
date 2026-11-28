export function rememberFailedPhoto(failed: ReadonlySet<string>, href: string): Set<string> {
	return new Set(failed).add(href);
}
