 

<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";

useHead({
  title: `Vixan Marketing Agency - Digital  Creative Agency Nuxt js Template`,
});
</script>

 


<template>
  <CommonScrollTop />
  <HeaderOne />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main>
        <HomesHome5HeroHomeFive />
        <HomesHome5VideoHomeFive />
        <HomesHome5ServiceHomeFive />
        <HomesHome2FeatureHomeTwo :style_2="true" />
        <HomesHome5PortfolioHomeFive />
        <HomesHomeFunFactHomeOne :style_2="true" />
        <HomesHomeAwardsHomeOne />
        <HomesHomeTestimonialHomeOne />
        <HomesHome2TeamHomeTwo :style_2="true" />
        <HomesHomeBrandHomeOne :style_2="true" />
        <HomesHomeBlogAreaHomeOne :style_2="true" />
        <HomesHome4AboutHomeFour />
      </main>
      <FooterOne />
    </div>
  </div>
</template>