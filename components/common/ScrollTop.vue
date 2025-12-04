

<script setup>

const isSticky = ref(false);

const handleSticky = () => {
  if (window.scrollY > 200) {
    isSticky.value = true;
  } else {
    isSticky.value = false;
  }
};

onMounted(() => {
  window.addEventListener('scroll', handleSticky);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleSticky);
});

const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const props = defineProps({
  style_2: Boolean
})



</script>


<template>
  <!-- back to top start -->  

  <span :class="`cs_scrollup ${isSticky ? 'cs_scrollup_show' : ''}`" @click="scrollTop" >
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 10L1.7625 11.7625L8.75 4.7875V20H11.25V4.7875L18.225 11.775L20 10L10 0L0 10Z" fill="currentColor"></path>
    </svg>
  </span>


  <!-- back to top end -->
</template>
 