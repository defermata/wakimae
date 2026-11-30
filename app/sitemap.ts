import type { MetadataRoute } from "next";

const baseUrl = "https://wakimae.com";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		"/",
		"/profile",
		"/design",
		"/design/3d",
		"/design/3d/flip4",
		"/design/concept",
		"/design/concept/lacia",
	].map((path) => ({
		url: `${baseUrl}${path}`,
	}));
}
