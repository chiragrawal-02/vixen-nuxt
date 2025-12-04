<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";


useHead({
  title: `Vixan - Digital  Creative Agency Nuxt js Template`
})

</script>



<template>
  <CommonScrollTop />
  <HeaderOne />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main> 
        <HomesHomeHeroAreaHomeOne />
        <HomesHomeMarqueeAreaHomeOne />
        <HomesHomeAboutHomeOne />
        <HomesHomeServiceHomeOne />
        <HomesHomePortfolioHomeOne  />
        <HomesHomeAwardsHomeOne />
        <HomesHomeTestimonialHomeOne />
        <HomesHomeFunFactHomeOne />
        <HomesHomeVideoHomeOne />
        <HomesHomeBlogHomeOne />
        <HomesHomeSubscribeHomeOne />
        <HomesHomeBrandHomeOne />
      </main>
      <FooterOne />
    </div>
  </div>
</template>
