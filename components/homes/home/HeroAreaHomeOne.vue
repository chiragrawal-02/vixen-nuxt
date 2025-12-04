<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";

import bg_img_1 from "~/assets/img/hero_img_1.jpg";
import bg_img_2 from "~/assets/img/hero_img_1.jpg";
import bg_img_3 from "~/assets/img/hero_img_1.jpg";

const hero_slider = [
  {
    img: bg_img_1,
    sub_title: "Creative Agency",
    title: "Expert Digital Services for Your Own Business",
    des: `Welcome to our digital agency! We specialize in helping businesses like yours succeed online. From website design and development to digital marketing and advertising, we have the tools and expertise to elevate your online presence. Let us help you lione evolving world of digital.`
  },
  {
    img: bg_img_2,
    sub_title: "Creative Agency",
    title: "Expert Digital Services for Your Own Business",
    des: `Welcome to our digital agency! We specialize in helping businesses like yours succeed online. From website design and development to digital marketing and advertising, we have the tools and expertise to elevate your online presence. Let us help you lione evolving world of digital.`
  },
  {
    img: bg_img_3,
    sub_title: "Creative Agency",
    title: "Expert Digital Services for Your Own Business",
    des: `Welcome to our digital agency! We specialize in helping businesses like yours succeed online. From website design and development to digital marketing and advertising, we have the tools and expertise to elevate your online presence. Let us help you lione evolving world of digital.`
  },
]

</script>



<template>
  <Swiper :loop="true" :autoPlay="{delay: 5000}" :modules="[Autoplay]"  class="cs_slider cs_slider_1">

    <SwiperSlide v-for="(item, index)  in hero_slider" :key="index" class="swiper-slide">
      <div class="cs_hero cs_style1 cs_center cs_parallax">
        <div class="cs_hero_bg cs_bg cs_parallax_bg" :style="{ backgroundImage: `url(${item.img})`}"></div>
        <div class="container">
          <div class="cs_hero_text">
            <div class="cs_hero_mini_title">
              <svg width="134" height="12" viewBox="0 0 134 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M133.53 6.53033C133.823 6.23744 133.823 5.76256 133.53 5.46967L128.757 0.696699C128.464 0.403806 127.99 0.403806 127.697 0.696699C127.404 0.989593 127.404 1.46447 127.697 1.75736L131.939 6L127.697 10.2426C127.404 10.5355 127.404 11.0104 127.697 11.3033C127.99 11.5962 128.464 11.5962 128.757 11.3033L133.53 6.53033ZM0 6.75H133V5.25H0V6.75Z"
                  fill="#101010" />
              </svg>
              {{ item.sub_title }}
            </div>
            <div class="cs_height_20 cs_height_lg_20"></div>
            <h1 class="cs_hero_title">
              {{ item.title }}
            </h1>
            <div class="cs_height_70 cs_height_lg_60"></div>
            <div class="cs_hero_text_in">
              <div class="cs_hero_subtitle">
                 {{ item.des }}
              </div>
              <div class="cs_height_65 cs_height_lg_40"></div>
              <div class="cs_hero_btn_wrap">
                <div class="cs_round_btn_wrap">
                  <NuxtLink href="/portfolio" class="cs_hero_btn cs_round_btn btn-item"><span></span>
                    Our Projects
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SwiperSlide>


    <!-- <div class="swiper-wrapper">
      <div class="swiper-slide">
        <div class="cs_hero cs_style1 cs_center cs_parallax">
          <div class="cs_hero_bg cs_bg cs_parallax_bg" data-src="assets/img/hero_img_1.png"></div>
          <div class="container">
            <div class="cs_hero_text">
              <div class="cs_hero_mini_title">
                <svg width="134" height="12" viewBox="0 0 134 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M133.53 6.53033C133.823 6.23744 133.823 5.76256 133.53 5.46967L128.757 0.696699C128.464 0.403806 127.99 0.403806 127.697 0.696699C127.404 0.989593 127.404 1.46447 127.697 1.75736L131.939 6L127.697 10.2426C127.404 10.5355 127.404 11.0104 127.697 11.3033C127.99 11.5962 128.464 11.5962 128.757 11.3033L133.53 6.53033ZM0 6.75H133V5.25H0V6.75Z"
                    fill="#101010" />
                </svg>
                Creative Agency
              </div>
              <div class="cs_height_20 cs_height_lg_20"></div>
              <h1 class="cs_hero_title">
                Expert Digital Services for Your Own Business
              </h1>
              <div class="cs_height_70 cs_height_lg_60"></div>
              <div class="cs_hero_text_in">
                <div class="cs_hero_subtitle">
                  Welcome to our digital agency! We specialize in helping businesses like yours
                  succeed online. From website design and development to digital marketing and
                  advertising, we have the tools and expertise to elevate your online presence.
                  Let us help you lione
                  evolving world of digital.
                </div>
                <div class="cs_height_65 cs_height_lg_40"></div>
                <div class="cs_hero_btn_wrap">
                  <div class="cs_round_btn_wrap">
                    <a href="portfolio.html" class="cs_hero_btn cs_round_btn btn-item"><span></span>
                      Our
                      Projects</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="swiper-slide">
        <div class="cs_hero cs_style1 cs_center cs_parallax">
          <div class="cs_hero_bg cs_bg cs_parallax_bg" data-src="assets/img/hero_img_1.png"></div>
          <div class="container">
            <div class="cs_hero_text">
              <div class="cs_hero_mini_title">
                <svg width="134" height="12" viewBox="0 0 134 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M133.53 6.53033C133.823 6.23744 133.823 5.76256 133.53 5.46967L128.757 0.696699C128.464 0.403806 127.99 0.403806 127.697 0.696699C127.404 0.989593 127.404 1.46447 127.697 1.75736L131.939 6L127.697 10.2426C127.404 10.5355 127.404 11.0104 127.697 11.3033C127.99 11.5962 128.464 11.5962 128.757 11.3033L133.53 6.53033ZM0 6.75H133V5.25H0V6.75Z"
                    fill="#101010" />
                </svg> Creative Agency
              </div>
              <div class="cs_height_20 cs_height_lg_20"></div>
              <h1 class="cs_hero_title">
                Expert Digital Services for Your Own Business
              </h1>
              <div class="cs_height_70 cs_height_lg_60"></div>
              <div class="cs_hero_text_in">
                <div class="cs_hero_subtitle">
                  Welcome to our digital agency! We specialize in helping businesses like yours
                  succeed online. From website design and development to digital marketing and
                  advertising, we have the tools and expertise to elevate your online presence.
                  Let us help you lione
                  evolving world of digital.
                </div>
                <div class="cs_height_65 cs_height_lg_40"></div>
                <div class="cs_hero_btn_wrap">
                  <div class="cs_round_btn_wrap">
                    <a href="#" class="cs_hero_btn cs_round_btn btn-item"><span></span> Our
                      Projects</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="swiper-slide">
        <div class="cs_hero cs_style1 cs_center cs_parallax">
          <div class="cs_hero_bg cs_bg cs_parallax_bg" data-src="assets/img/hero_img_1.png"></div>
          <div class="container">
            <div class="cs_hero_text">
              <div class="cs_hero_mini_title">
                <svg width="134" height="12" viewBox="0 0 134 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M133.53 6.53033C133.823 6.23744 133.823 5.76256 133.53 5.46967L128.757 0.696699C128.464 0.403806 127.99 0.403806 127.697 0.696699C127.404 0.989593 127.404 1.46447 127.697 1.75736L131.939 6L127.697 10.2426C127.404 10.5355 127.404 11.0104 127.697 11.3033C127.99 11.5962 128.464 11.5962 128.757 11.3033L133.53 6.53033ZM0 6.75H133V5.25H0V6.75Z"
                    fill="#101010" />
                </svg> Creative Agency
              </div>
              <div class="cs_height_20 cs_height_lg_20"></div>
              <h1 class="cs_hero_title">
                Expert Digital Services for Your Own Business
              </h1>
              <div class="cs_height_70 cs_height_lg_60"></div>
              <div class="cs_hero_text_in">
                <div class="cs_hero_subtitle">
                  Welcome to our digital agency! We specialize in helping businesses like yours
                  succeed online. From website design and development to digital marketing and
                  advertising, we have the tools and expertise to elevate your online presence.
                  Let us help you lione
                  evolving world of digital.
                </div>
                <div class="cs_height_65 cs_height_lg_40"></div>
                <div class="cs_hero_btn_wrap">
                  <div class="cs_round_btn_wrap">
                    <a href="#" class="cs_hero_btn cs_round_btn btn-item"><span></span> Our
                      Projects</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div> -->


    <div class="cs_pagination cs_style1"></div>
  </Swiper>
</template>