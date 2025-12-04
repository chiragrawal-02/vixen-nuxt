// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	devtools: { enabled: false },

	app: {
		head: {
			title: "Vixan - Vue Nuxt Template",
			charset: "utf-8",
			viewport: "width=device-width, initial-scale=1",
			script: [{}],
		},
	},

	css: [

		"swiper/css/bundle",
		"bootstrap/scss/bootstrap.scss", 
    "~/assets/sass/style.scss",
	],
});
