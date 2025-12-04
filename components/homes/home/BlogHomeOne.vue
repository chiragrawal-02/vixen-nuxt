<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination } from "swiper/modules";

import blog_img_1 from "~/assets/img/post_1.jpg";
import blog_img_2 from "~/assets/img/post_2.jpg";
import blog_img_3 from "~/assets/img/post_3.jpg";

const blog_data = [
  {
    id: 1,
    img: blog_img_1,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 2,
    img: blog_img_2,
    title: `How a Creative Agency Can Help?`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 3,
    img: blog_img_3,
    title: `Maximizing Your Marketing Budget`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 4,
    img: blog_img_1,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 5,
    img: blog_img_2,
    title: `How a Creative Agency Can Help?`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 6,
    img: blog_img_3,
    title: `Maximizing Your Marketing Budget`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
];

const props = defineProps({
  style_3: Boolean,
});
</script>


<template>
  <!-- Start Blog -->
  <section>
    <div class="container">
      <div v-if="style_3" class="cs_section_heading cs_style_1 cs_type_1">
        <div class="cs_section_heading_text">
          <h2 class="cs_section_title anim_heading_title">
            Related News <br />
            New Day New Inspiration
          </h2>
        </div>
      </div>

      <div v-if="!style_3" class="cs_section_heading cs_style_1 cs_type_1">
        <div class="cs_section_heading_text">
          <div class="cs_section_subtitle anim_div_ShowZoom">Our Blog</div>
          <h2 class="cs_section_title anim_heading_title">
            New Day <br />New Inspiration
          </h2>
        </div>
        <div class="cs_section_heading_right cs_btn_anim">
          <NuxtLink to="/blog" class="cs_btn cs_style_1">
            <span>View All Blogs</span>
            <svg
              width="19"
              height="13"
              viewBox="0 0 19 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18.5303 7.03033C18.8232 6.73744 18.8232 6.26256 18.5303 5.96967L13.7574 1.1967C13.4645 0.903806 12.9896 0.903806 12.6967 1.1967C12.4038 1.48959 12.4038 1.96447 12.6967 2.25736L16.9393 6.5L12.6967 10.7426C12.4038 11.0355 12.4038 11.5104 12.6967 11.8033C12.9896 12.0962 13.4645 12.0962 13.7574 11.8033L18.5303 7.03033ZM0 7.25H18V5.75H0V7.25Z"
                fill="currentColor"
              ></path>
            </svg>
          </NuxtLink>
        </div>
      </div>

      <div class="cs_height_100 cs_height_lg_60"></div>
      
      <Swiper
        :loop="true"
        :speed="1000"
        :slides-per-view="'auto'"
        :space-between="30"
        :modules="[Pagination]"
        :pagination="{
          el: '.cs_pagination',
          clickable: true,
        }"
        class="cs_slider cs_slider_3 anim_blog"
      >
        <SwiperSlide
          v-for="(item, i) in blog_data"
          :key="i"
          class="swiper-slide"
        >
          <div class="cs_post cs_style_1">
            <NuxtLink to="/blog-details" class="cs_post_thumb">
              <img :src="item.img" alt="Thumb" />
            </NuxtLink>
            <div class="cs_post_info">
              <h2 class="cs_post_title">
                <NuxtLink to="/blog-details">{{ item.title }}</NuxtLink>
              </h2>
              <p class="cs_m0">{{ item.des }}</p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
  <!-- End Blog -->

  <div v-if="!style_3" class="cs_height_150 cs_height_lg_60"></div>
</template>
