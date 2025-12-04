 


<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";

useHead({
  title: `Vixan Creative Protfolio - Digital  Creative Agency Nuxt js Template`
})



</script>

 


<template>
  <CommonScrollTop />
  <HeaderOne />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main>
        <HomesHome4HeroHomeFour />
        <HomesHome4ServiceHomeFour />
        <HomesHome4PortfolioHomeFour />
        <HomesHomeTestimonialHomeOne />
        <HomesHomeBlogAreaHomeOne :style_2="true" />
        <HomesHome4AboutHomeFour />               
      </main>
      <FooterOne />
    </div>
  </div>
</template>