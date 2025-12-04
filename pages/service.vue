
<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";


useHead({
  title: `Vixan Service - Digital  Creative Agency Nuxt js Template`
})

</script>



<template>
  <CommonScrollTop />
  <HeaderOne />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main> 
        <ServiceHeroService />
        <Service />
        <HomesHomeTestimonialHomeOne :style_service="true" />
        <HomesHome4AboutHomeFour />         
      </main>
      <FooterOne />
    </div>
  </div>
</template>

