

<script setup>
import gellary_img_1 from "@/assets/img/about_gallery_1.jpg";
import gellary_img_2 from "@/assets/img/about_gallery_2.jpg";
import gellary_img_3 from "@/assets/img/about_gallery_3.jpg";
import { Swiper, SwiperSlide } from 'swiper/vue'; 
import {Pagination } from 'swiper/modules'; 

 
const gellary_data = [
  gellary_img_1,
  gellary_img_2,
  gellary_img_3,
  gellary_img_1,
  gellary_img_2,
  gellary_img_3,

]


const props = defineProps({
  style_2: Boolean
})


</script>


<template>
   <div v-if="!style_2" class="cs_height_150 cs_height_lg_60"></div>
        <!-- Start gellary -->
        <section>
            <div class="container">
                <div class="cs_section_heading cs_style_1 cs_type_1">
                    <div class="cs_section_heading_text">
                        <div class="cs_section_subtitle anim_div_ShowZoom">Gallery</div>
                        <h2 class="cs_section_title anim_heading_title">
                            Inspiring Creativity A Gallery of Work from Our Creative Agency
                        </h2>
                    </div>
                </div>
                <div class="cs_height_150 cs_height_lg_60"></div>
            </div>
            <Swiper 
            :loop="true"
            :speed="1000"
            :slidesPerView="'auto'"
            :spaceBetween="30"
            :modules="[Pagination]"
            :pagination="{
              el: '.cs_pagination',
              clickable: true
            }"
            class="cs_slider cs_slider_6">
              <SwiperSlide v-for="(item, index) in gellary_data" :key="index" class="swiper-slide">
                  <img :src="item" class="card-img" alt="..." />
              </SwiperSlide> 
            </Swiper>
        </section>
        <!-- End Gellary -->
</template>
 