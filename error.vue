<script setup>
import HeaderOne from "~/layouts/headers/HeaderOne.vue";
import FooterOne from "~/layouts/footers/FooterOne.vue";


useHead({
  title: `Vixan 404 || error - Digital  Creative Agency Nuxt js Template`
})
 

</script>

<template>
  <div>
    <HeaderOne />
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <ErrorArea /> 
        <FooterOne />
      </div>
    </div>
  </div>
</template>

 