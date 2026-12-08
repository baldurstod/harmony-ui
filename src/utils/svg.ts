export function txtToSVGImageElement(svgContent: string): SVGImageElement | null {
	const doc = new DOMParser().parseFromString(svgContent, 'image/svg+xml');
	return doc.querySelector('svg') as SVGImageElement | null;
}
