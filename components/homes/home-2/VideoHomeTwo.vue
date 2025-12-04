<script setup>

import bg_img from "~/assets/img/video_block_2.jpg"


// video popup
import { useVideoModal } from "~/components/composables/useVideoModal";
const { playVideo } = useVideoModal();
const videoUrl = 'https://www.youtube.com/embed/5IanQIwhA4E?si=mH_11uavYvmADRlD';



</script>


<template>
  <div class="cs_height_100 cs_height_lg_60"></div>
  <!-- Start video section -->
  <div class="cs_parallax">
    <a @click="playVideo(videoUrl)"  
      class="cs_digital_agency cs_video_block cs_style1 cs_video_open cs_bg cs_parallax_bg"
      :style="{ backgroundImage: `url(${bg_img})`, cursor: 'pointer' }">
      <span class="cs_player_btn cs_accent_color">
        <span></span>
      </span>
    </a>
  </div>
  <!-- End video section -->
  <CommonVideoModal />

</template>
