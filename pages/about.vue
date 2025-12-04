

<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";

useHead({
  title: `Vixan About - Digital  Creative Agency Nuxt js Template`,
});
</script>


<template>
  <CommonScrollTop />
  <HeaderOne />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main>
        <AboutBanner />
        <HomesHomeVideoHomeOne :style_2="true" />
        <HomesHomeFunFactHomeOne :style_3="true" />
        <About />
        <HomesHome2TeamHomeTwo :style_2="true" :style_3="true" />
        <HomesHomeAwardsHomeOne :style_2="true" />
        <HomesHomeTestimonialHomeOne /> 
        <AboutGellary :style_2="true" />
        <HomesHomeBrandHomeOne />
      </main>
      <FooterOne />
    </div>
  </div>
</template>