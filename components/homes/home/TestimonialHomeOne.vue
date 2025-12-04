<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, Pagination } from "swiper/modules";

import avatar_img from "~/assets/img/avatar_1.jpg";

const testimonial_data = [
  {
    img: avatar_img,
    name: `Delores Olivo`,
    location: `From UK`,
    des: `“Welcome to our digital agency We specialize in helping business most like yours succeed online. From website design and development to digital marketing agency”`,
  },
  {
    img: avatar_img,
    name: `Delores Olivo`,
    location: `From USA`,
    des: `“Welcome to our digital agency We specialize in helping business most like yours succeed online. From website design and development to digital marketing agency”`,
  },
  {
    img: avatar_img,
    name: `Delores Olivo`,
    location: `From Astrolia`,
    des: `“Welcome to our digital agency We specialize in helping business most like yours succeed online. From website design and development to digital marketing agency”`,
  },
]

const props = defineProps({
  style_service: Boolean,
})

</script>



<template>

  <!-- Start Testimonial -->
  <section :class="`${style_service ? 'cs_shape_wrap_3' : 'cs_primary_bg cs_shape_wrap_2'}`">
    <template v-if="!style_service">
      <div class="cs_shape_1">
        <svg width="1041" height="1005" viewBox="0 0 1041 1005" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle opacity="0.3" cx="538.5" cy="502.5" r="501.5" stroke="#454545" stroke-width="2" />
          <circle opacity="0.3" cx="501.5" cy="526.5" r="458.5" stroke="#454545" stroke-width="2" />
          <circle opacity="0.3" cx="453" cy="570" r="424" stroke="#454545" stroke-width="2" />
          <circle opacity="0.3" cx="396" cy="591" r="377" stroke="#454545" stroke-width="2" />
          <circle opacity="0.3" cx="330" cy="630" r="329" stroke="#454545" stroke-width="2" />
        </svg>
      </div>
      <div class="cs_shape_2">
        <svg width="149" height="149" viewBox="0 0 149 149" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.23">
            <path
              d="M54.7532 1.16162C47.1932 42.2265 41.0646 48.3548 0 55.9147C41.065 63.4746 47.1932 69.6029 54.7532 110.668C62.3131 69.6029 68.4414 63.4746 109.506 55.9147C68.4414 48.3548 62.3128 42.2265 54.7532 1.16162Z"
              fill="#454545" />
            <path
              d="M114.179 78.1968C109.372 104.312 105.474 108.21 79.3584 113.018C105.474 117.825 109.372 121.723 114.179 147.838C118.987 121.723 122.885 117.825 149 113.018C122.884 108.21 118.987 104.312 114.179 78.1968Z"
              fill="#454545" />
          </g>
        </svg>
      </div>
    </template>

    <div class="cs_height_150 cs_height_lg_60"></div>
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-4">
          <div>
            <img src="~/assets/img/testimonial_thumb_1.jpg" alt="" class="w-100" />
          </div>
        </div>
        <div class="col-lg-7 offset-lg-1">
          <div :class="`cs_testimonial ${style_service ? 'cs_style_2' : 'cs_style_1 cs_color_1'}`">
            <h2 class="cs_testimonial_title">
              Some Of Our Respected Happy Clients Says
            </h2>
            <Swiper 
            :loop="true" 
            :autoPlay="{ delay: 5000 }" 
            :modules="[Autoplay, Pagination]" 
            :pagination="{
              el: '.cs_pagination',
              clickable: true

            }" class="cs_slider cs_slider_4">
              <SwiperSlide v-for="(item, index) in testimonial_data" :key="index" class="swiper-slide">
                <div class="cs_testimonial_box">
                  <div class="cs_testimonial_quote_icon">
                    <svg width="61" height="44" viewBox="0 0 61 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 26.2855H12.9844L4.32807 43.4283H17.3125L25.9689 26.2855V0.571289H0V26.2855Z"
                        fill="#FF6B00" />
                      <path
                        d="M34.625 0.571289V26.2855H47.6094L38.9531 43.4283H51.9375L60.5939 26.2855V0.571289H34.625Z"
                        fill="#FF6B00" />
                    </svg>
                  </div>
                  <blockquote class="cs_testimonial_text">
                    {{ item.des }}
                  </blockquote>
                  <div class="cs_testimonial_meta">
                    <div class="cs_testimonial_avatar">
                      <img :src="item.img" alt="Avatar" />
                    </div>
                    <div class="cs_testimonial_meta_right">
                      <h3 class="cs_testimonial_avatar_name">
                        {{ item.name }}
                      </h3>
                      <div class="cs_testimonial_avatar_designation">
                        {{ item.location }}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <div class="cs_pagination cs_style1"></div>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
    <div  v-if="!style_service" class="cs_height_150 cs_height_lg_60"></div>
  </section>
  <!-- End Testimonial -->
  <div  v-if="!style_service" class="cs_height_115 cs_height_lg_60"></div>

</template>