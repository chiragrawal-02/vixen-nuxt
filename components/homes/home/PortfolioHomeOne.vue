<script setup>

import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, Pagination } from "swiper/modules";

import portfolio_img_1 from '~/assets/img/portfolio_1.jpg';
import portfolio_img_2 from '~/assets/img/portfolio_2.jpg';
import portfolio_img_3 from '~/assets/img/portfolio_3.jpg';

const portfolio_slider = [
  {
    img: portfolio_img_1,
    title: `Project Task Management`,
    category: `Digital Services / App Design`,
  },
  {
    img: portfolio_img_2,
    title: `Project Task Management`,
    category: `Digital Services / Web Design`,
  },
  {
    img: portfolio_img_3,
    title: `Project Task Management`,
    category: `Digital Services / Figma Design`,
  },
  {
    img: portfolio_img_1,
    title: `Project Task Management`,
    category: `Digital Services / App Design`,
  },
  {
    img: portfolio_img_2,
    title: `Project Task Management`,
    category: `Digital Services / Web Design`,
  },
  {
    img: portfolio_img_3,
    title: `Project Task Management`,
    category: `Digital Services / Figma Design`,
  },
  
]

</script>

<template>
  <!-- Start Portfolio Section -->
  <div class="cs_horizontal_scroll_wrap">
    <div class="cs_height_145 cs_height_lg_60"></div>
    <div class="container">
      <div class="cs_section_heading cs_style_1 cs_type_2">
        <div class="cs_section_heading_text">
          <div class="cs_section_subtitle anim_div_ShowZoom">
            Portfolio
          </div>
          <h2 class="cs_section_title anim_heading_title">
            Some Recent Project We Successfully Done
          </h2>
        </div>
      </div>
      <div class="cs_height_100 cs_height_lg_60"></div>
    </div>
    <Swiper 
    :loop="true" 
    :speed="1000"    
    :slides-per-view="'auto'"  
    :autoPlay="{ delay: 5000 }" 
    :modules="[Autoplay, Pagination]"   
    :pagination="{
      el: '.cs_pagination',
      clickable: true
    }" 
    class="cs_horizontal_scrolls anim_div_ShowDowns">

      <SwiperSlide v-for="(item, index) in portfolio_slider" :key="index" class="swiper-slide">
        <div class="cs_horizontal_scroll">
          <NuxtLink to="/portfolio-details" class="cs_portfolio cs_style_1">
            <div class="cs_portfolio_img">
              <img :src="item.img" alt="Thumb" />
            </div>
            <div class="cs_portfolio_overlay"></div>
            <div class="cs_portfolio_info">
              <h2 class="cs_portfolio_title">
                {{ item.title }}
              </h2>
              <div class="cs_portfolio_subtitle">
                {{ item.category }}
              </div>
            </div>
          </NuxtLink>
        </div>
      </SwiperSlide>

    </Swiper>
  </div>
  <!-- End Portfolio Section -->
  <div class="cs_height_145 cs_height_lg_60"></div>
</template>