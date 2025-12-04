<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";


import bg_img_1 from "~/assets/img/about_img.jpg";
import bg_img_2 from "~/assets/img/about_img.jpg";
import bg_img_3 from "~/assets/img/about_img.jpg";

const about_slider = [
  {
    img: bg_img_1,
    sub_title: "Our Mission",
    title: `Unleashing Creativity to Transform Your Business`,
    des: `Welcome to our digital agency! We specialize in helping businesses like yours succeed online. From website design and development to digital marketing and advertising, we have the tools and expertise to elevate your online presence. Let us help you lione evolving world of digital.`,
  },
  {
    img: bg_img_2,
    sub_title: "Our Mission",
    title: `Unleashing Creativity to Transform Your Business`,
    des: `Welcome to our digital agency! We specialize in helping businesses like yours succeed online. From website design and development to digital marketing and advertising, we have the tools and expertise to elevate your online presence. Let us help you lione evolving world of digital.`,
  },
  {
    img: bg_img_3,
    sub_title: "Our Mission",
    title: `Unleashing Creativity to Transform Your Business`,
    des: `Welcome to our digital agency! We specialize in helping businesses like yours succeed online. From website design and development to digital marketing and advertising, we have the tools and expertise to elevate your online presence. Let us help you lione evolving world of digital.`,
  },
]


const navigation = {
  nextEl: ".cs_swiper_button_next",
  prevEl: ".cs_swiper_button_prev",
};

const pagination = {
  el: ".cs_pagination",
  clickable: true,
  type: "fraction",
  renderFraction: function (currentClass, totalClass) {
    return `<span class="${currentClass}"></span> ${' / '} <span class="${totalClass}"></span>`;
  },
};


</script>


<template>
  <div class="cs_height_130 cs_height_lg_60"></div>
  <!-- Start About Us Section -->
  <Swiper :loop="true" :speed="1000" :modules="[Navigation, Pagination]" :navigation="navigation" :pagination="pagination" class="cs_slider cs_slider_2">

    <SwiperSlide v-for="(item, index) in about_slider" :key="index" class="swiper-slide">
      <div class="cs_about cs_style_1">
        <div class="cs_about_bg cs_bg" :style="{ backgroundImage: `url(${item.img})`}"></div>
        <div class="container">
          <div class="cs_about_text">
            <div class="cs_section_heading cs_style_1">
              <div class="cs_section_heading_text">
                <div class="cs_section_subtitle">{{ item.sub_title }}</div>
                <h2 class="cs_section_title">
                  {{ item.title }}
                </h2>
              </div>
            </div>
            <div class="cs_height_40 cs_height_lg_30"></div>
            <p class="cs_m0">
              {{ item.des }}
            </p>
          </div>
        </div>
      </div>
    </SwiperSlide> 


    <div class="container">
      <div class="cs_swiper_controll">
        <div class="cs_pagination cs_style2 cs_primary_font"></div>
        <div class="cs_swiper_navigation_wrap">
          <div class="cs_swiper_button_prev" :style="{cursor: 'pointer'}">
            <svg width="82" height="24" viewBox="0 0 82 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M82 1H2L24 23" stroke="currentColor" />
            </svg>
          </div>
          <div class="cs_swiper_button_next" :style="{cursor: 'pointer'}">
            <svg width="82" height="24" viewBox="0 0 82 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 23H80L58 1" stroke="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </Swiper>
</template>