
<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";


useHead({
  title: `Vixan Portfolio Details - Digital  Creative Agency Nuxt js Template`
})

</script>



<template>
  <CommonScrollTop />
  <HeaderOne />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main> 
        <PortfolioDetails />
        <HomesHome4AboutHomeFour />         
      </main>
      <FooterOne />
    </div>
  </div>
</template>

