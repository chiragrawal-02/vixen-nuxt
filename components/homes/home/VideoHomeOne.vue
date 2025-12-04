
<script setup> 
import bg_img from "~/assets/img/video_block.jpg"
 

// video popup
import { useVideoModal } from "~/components/composables/useVideoModal";
const { playVideo } = useVideoModal();
const videoUrl = 'https://www.youtube.com/embed/5IanQIwhA4E?si=mH_11uavYvmADRlD';



const props = defineProps({
  style_2: Boolean
})



</script>



<template>
  <div v-if="style_2" class="cs_height_100 cs_height_lg_60"></div>
  <!-- Start Video Block -->
  <div class="container">
    <div class="cs_parallax">
      <a @click="playVideo(videoUrl)"  
        class="cs_video_block cs_style1 cs_video_open cs_bg cs_parallax_bg"
        :style="{ backgroundImage: `url(${bg_img})`, cursor: 'pointer'}">
        <span class="cs_player_btn cs_accent_color">
          <span></span>
        </span>
      </a>
    </div>
  </div>
  <!-- End Video Block -->
  <div class="cs_height_150 cs_height_lg_60"></div>

  <CommonVideoModal />
  
</template>
