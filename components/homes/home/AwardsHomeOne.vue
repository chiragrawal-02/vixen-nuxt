

<script setup>

import award_img_1 from "~/assets/img/award_1.svg";
import award_img_2 from "~/assets/img/award_2.svg";
import award_img_3 from "~/assets/img/award_3.svg";

import award_thumb_1 from "~/assets/img/award_thumb_1.jpg";
import award_thumb_2 from "~/assets/img/award_thumb_2.jpg";
import award_thumb_3 from "~/assets/img/award_thumb_3.jpg";

const award_data = [
  {
    id: 1,
    ward_img: award_img_1,
    img: award_thumb_1,
    brand: `Dribbbble`,
    title: `IOS App Design Award`,
    des: `Welcome to our digital agency We specialize in helping business most like yours succeed online. From website design.`,
  },
  {
    id: 2,
    ward_img: award_img_2,
    img: award_thumb_2,
    brand: `Envato`,
    title: `Elite Author Award`,
    des: `Welcome to our digital agency We specialize in helping business most like yours succeed online. From website design.`,
  },
  {
    id: 3,
    ward_img: award_img_3,
    img: award_thumb_3,
    brand: `Awwward`,
    title: `CSS Design Award`,
    des: `Welcome to our digital agency We specialize in helping business most like yours succeed online. From website design.`,
  },
]

const activeTab = ref(0);

const handleMouseEnter = (index) => {
  activeTab.value = index;
};


const props = defineProps({
  style_2: Boolean
})


</script>


<template>
  <div v-if="style_2" class="cs_height_145 cs_height_lg_60"></div>
  <!-- Start Awards Section -->
  <section>
    <div class="container">
      <div class="cs_section_heading cs_style_1 cs_type_1 swiper-slide swiper-slide-active">
        <div class="cs_section_heading_text">
          <div class="cs_section_subtitle anim_div_ShowZoom">
            Our Awards
          </div>
          <h2 class="cs_section_title anim_heading_title">
            Recognizing Excellence Our Award Winning Work
          </h2>
        </div>
      </div>
      <div class="cs_height_100 cs_height_lg_60"></div>
      <div class="cs_card_2_list">

        <div 
        v-for="(item, i) in award_data" 
        :key="i"
        @mouseenter="handleMouseEnter(i)"
         :class="`cs_card cs_style_2 cs_hover_tab anim_div_ShowDowns  ${ activeTab === i ? 'active' : '' }`">
          <div class="cs_card_left">
            <div class="cs_card_logo">
              <img :src="item.ward_img" alt="Award" />
            </div>
            <div>
              <h2 class="cs_card_title">{{ item.title }}</h2>
              <div class="cs_card_subtitle">
                {{ item.des }}
              </div>
            </div>
          </div>
          <div class="cs_card_right">
            <h2 class="cs_card_brand">{{ item.brand }}</h2>
          </div>
          <div class="cs_card_hover_img">
            <img :src="item.img" alt="Thumb" />
          </div>
        </div>

      </div>
    </div>
  </section>
  <!-- End Awards Section -->
  <div class="cs_height_145 cs_height_lg_60"></div>
</template>