<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";

useHead({
  title: `Vixan Startup Agency - Digital  Creative Agency Nuxt js Template`
})

</script>


<template>
  <CommonScrollTop />
  <HeaderOne />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main>
        <HomesHome-2HeroHomeTwo />
        <HomesHome2VideoHomeTwo />
        <HomesHome2InnovativeHomeTwo />
        <HomesHome2MarqueeAreaHomeTwo />
        <HomesHome2FeatureHomeTwo />
        <HomesHome2ServiceHomeTwo />
        <HomesHomePortfolioHomeOne />
        <HomesHomeAwardsHomeOne />
        <HomesHomeTestimonialHomeOne />
        <HomesHome2TeamHomeTwo :style_2="true" />
        <HomesHomeBrandHomeOne :style_2="true" />
        <HomesHome2AboutUs />
        <HomesHome2BlogHomeTwo />
      </main>
      <FooterOne />
    </div>
  </div>
</template>