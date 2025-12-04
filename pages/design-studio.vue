

<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";

useHead({
  title: `Vixan Design Studio - Digital  Creative Agency Nuxt js Template`,
});



</script>

 


<template>
  <CommonScrollTop />
  <HeaderOne />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main>
        <HomesHome3HeroHomeThree />
        <HomesHome3JourneyHomeThree />
        <HomesHome3MarqueeAreaHomeThree />
        <HomesHome3ServiceHomeThree />
        <HomesHome3PortfolioHomeThree />
        <HomesHomeAwardsHomeOne />
        <HomesHomeTestimonialHomeOne />
        <HomesHome2TeamHomeTwo :style_2="true" />
        <HomesHome2AboutUs />
        <HomesHomeBrandHomeOne :style_2="true" />
        <HomesHome2BlogHomeTwo :style_2="true" />       
      </main>
      <FooterOne />
    </div>
  </div>
</template>
 