


<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";


useHead({
  title: `Vixan faq - Digital  Creative Agency Nuxt js Template`
})

</script>



<template>
  <CommonScrollTop />
  <HeaderOne />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main> 
        <FaqArea />                
      </main>
      <FooterOne />
    </div>
  </div>
</template>

