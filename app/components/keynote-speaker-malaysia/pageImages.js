import { ENGAGEMENT_PHOTOS } from "./engagementPhotos";
import { GALLERY, IMAGE_DIR, KEYNOTES, MASTERCLASSES } from "./malaysiaData";

const url = (name) => `https://jeromejoseph.com${IMAGE_DIR}/${name}.webp`;

/** Event photos on this page with a description and place. Used by the page schema and the image sitemap. */
export const EVENT_IMAGES = [
	...GALLERY.map((photo) => ({ url: url(photo.name), caption: photo.alt, country: "Malaysia" })),
	...Object.entries(ENGAGEMENT_PHOTOS).flatMap(([country, photos]) =>
		Object.entries(photos).map(([key, alt]) => ({
			url: url(`keynote-speaker-${country}-${key}`),
			caption: alt,
			country: country[0].toUpperCase() + country.slice(1),
		})),
	),
];

/** Every image the sitemap lists for this page. */
export const SITEMAP_IMAGES = [
	"https://jeromejoseph.com/images/1a_obl8fe.jpg",
	...EVENT_IMAGES.map((image) => image.url),
	...[...KEYNOTES, ...MASTERCLASSES].map((item) => url(item.image.name)),
];
