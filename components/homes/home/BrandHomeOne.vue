<script setup>

import brand_img_1 from "~/assets/img/partner_1.svg"
import brand_img_2 from "~/assets/img/partner_2.svg"
import brand_img_3 from "~/assets/img/partner_3.svg"
import brand_img_4 from "~/assets/img/partner_4.svg"
import brand_img_5 from "~/assets/img/partner_5.svg"
import brand_img_6 from "~/assets/img/partner_6.svg"
import brand_img_7 from "~/assets/img/partner_7.svg"
import brand_img_8 from "~/assets/img/partner_8.svg"
import brand_img_9 from "~/assets/img/partner_11.svg"

const brand_data = [
  brand_img_1,
  brand_img_2,
  brand_img_3,
  brand_img_4,
  brand_img_5,
  brand_img_6,
  brand_img_7,
  brand_img_8,
  brand_img_9,

]

import brand_thumb_1 from "~/assets/img/partner_9.svg"
import brand_thumb_2 from "~/assets/img/partner_10.svg"
import brand_thumb_3 from "~/assets/img/partner_11.svg"
import brand_thumb_4 from "~/assets/img/partner_12.svg"
import brand_thumb_5 from "~/assets/img/partner_13.svg"
import brand_thumb_6 from "~/assets/img/partner_14.svg"
import brand_thumb_7 from "~/assets/img/partner_15.svg"
import brand_thumb_8 from "~/assets/img/partner_1.svg"
import brand_thumb_9 from "~/assets/img/partner_3.svg"


const brand_thumb_data = [
  brand_thumb_1,
  brand_thumb_2,
  brand_thumb_3,
  brand_thumb_4,
  brand_thumb_5,
  brand_thumb_6,
  brand_thumb_7,
  brand_thumb_8,
  brand_thumb_9,
]

const props = defineProps({
  style_2: Boolean
})

</script>


<template>

  <!-- Start Partner Logo -->

  <template v-if="style_2">
    <div class="cs_height_150 cs_height_lg_60"></div>
    <p class="text-center cs_font_18 cs_normal">
      130+ Our Client & Partner We Are Working Together
    </p>
    <div class="cs_height_100 cs_height_lg_60"></div>
  </template>

  <div v-if="!style_2" class="cs_height_140 cs_height_lg_70"></div>

  <div class="cs_moving_section_wrap cs_bold cs_moving_section_hover_push">
    <div class="cs_moving_section_in">
      <div class="cs_moving_section cs_animation_speed_40">
        <div class="cs_partner_logo_wrap">
          <div v-for="(item, i) in brand_data" :key="i" class="cs_partner_logo">
            <img :src="item" alt="Partner" />
          </div>
        </div>
      </div>
      <div class="cs_moving_section cs_animation_speed_40">
        <div class="cs_partner_logo_wrap">
          <div v-for="(item, i) in brand_data" :key="i" class="cs_partner_logo">
            <img :src="item" alt="Partner" />
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="cs_height_45 cs_height_lg_45"></div>
  <div class="cs_moving_section_wrap cs_bold cs_moving_section_hover_push">
    <div class="cs_moving_section_in">
      <div class="cs_moving_section cs_animation_speed_50">
        <div class="cs_partner_logo_wrap">

          <div v-for="(itme, i) in brand_thumb_data" :key="i" class="cs_partner_logo">
            <img :src="itme" alt="Partner" />
          </div>



        </div>
      </div>
      <div class="cs_moving_section cs_animation_speed_50">
        <div class="cs_partner_logo_wrap">
          <div v-for="(itme, i) in brand_thumb_data" :key="i" class="cs_partner_logo">
            <img :src="itme" alt="Partner" />
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="cs_height_140 cs_height_lg_70"></div>
  <!-- End Partner Logo -->
</template>
