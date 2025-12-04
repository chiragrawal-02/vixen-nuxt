
<script setup>
import bg_img from "~/assets/img/hero_img_1.jpg";

const banner_data = [
  {
    id: 1,
    title: "Application Development",
    description:
      "Welcome to our digital agency We specialize in helping businesses like yours succeed online. From website design and development to digital marketing agency.",
  },
  {
    id: 2,
    title: "Web Development",
    description:
      "Welcome to our digital agency We specialize in helping businesses like yours succeed online. From website design and development to digital marketing agency.",
  },
  {
    id: 3,
    title: "Digital Services",
    description:
      "Welcome to our digital agency We specialize in helping businesses like yours succeed online. From website design and development to digital marketing agency.",
  },
  {
    id: 4,
    title: "Digital Product Design",
    description:
      "Welcome to our digital agency We specialize in helping businesses like yours succeed online. From website design and development to digital marketing agency.",
  },
  {
    id: 5,
    title: "Digital Marketing",
    description:
      "Welcome to our digital agency We specialize in helping businesses like yours succeed online. From website design and development to digital marketing agency.",
  },
  {
    id: 6,
    title: "IOS App Development",
    description:
      "Welcome to our digital agency We specialize in helping businesses like yours succeed online. From website design and development to digital marketing agency.",
  },
];
</script>

<template>
  <div class="cs_height_219 cs_height_lg_120"></div>
  <!-- start services banner -->
  <section class="position-relative">
    <div class="container">
      <div class="cs_section_heading cs_style_1">
        <div class="cs_section_heading_text">
          <h2 class="cs_section_title anim_word_writting">
            Transform Your Online Presence with Our Digital Agency Services
          </h2>
        </div>
      </div>
      <div class="cs_height_100 cs_height_lg_60"></div>
      <div class="cs_card_1_list">
        <div
          v-for="(item, i) in banner_data"
          :key="i"
          class="cs_card cs_style_1 anim_div_ShowDowns">
          <div class="cs_card_left">
            <div
              class="cs_card_number cs_primary_font"
              :style="{ backgroundImage: `url(${bg_img})`}">
              0{{ i + 1 }}
            </div>
          </div>
          <div class="cs_card_right">
            <div class="cs_card_right_in">
              <h2 class="cs_card_title">
                <NuxtLink to="/service-details">{{ item.title }}</NuxtLink>
              </h2>
              <div class="cs_card_subtitle">
                {{ item.description }}
              </div>
            </div>
          </div>
          <div class="cs_card_link_wrap">
            <NuxtLink to="/service-details" class="cs_card_link">
              <span>
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M0.340728 29.2063C0.722095 29.5875 1.34043 29.5875 1.72188 29.2063L29.0656 1.8625C29.4469 1.48106 29.4469 0.862698 29.0656 0.481253C28.6842 0.100002 28.0658 0.100002 27.6844 0.481253L0.340728 27.825C-0.0406592 28.2064 -0.0406592 28.8248 0.340728 29.2063Z"
                    fill="currentColor"
                  ></path>
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M28.375 26.5625C28.9143 26.5625 29.3516 26.1252 29.3516 25.5859V1.17188C29.3516 0.632618 28.9143 0.195312 28.375 0.195312H3.96094C3.42168 0.195312 2.98438 0.632618 2.98438 1.17188C2.98438 1.71113 3.42168 2.14844 3.96094 2.14844H27.3984V25.5859C27.3984 26.1252 27.8357 26.5625 28.375 26.5625Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
              <span>
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M0.340728 29.2063C0.722095 29.5875 1.34043 29.5875 1.72188 29.2063L29.0656 1.8625C29.4469 1.48106 29.4469 0.862698 29.0656 0.481253C28.6842 0.100002 28.0658 0.100002 27.6844 0.481253L0.340728 27.825C-0.0406592 28.2064 -0.0406592 28.8248 0.340728 29.2063Z"
                    fill="currentColor"
                  ></path>
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M28.375 26.5625C28.9143 26.5625 29.3516 26.1252 29.3516 25.5859V1.17188C29.3516 0.632618 28.9143 0.195312 28.375 0.195312H3.96094C3.42168 0.195312 2.98438 0.632618 2.98438 1.17188C2.98438 1.71113 3.42168 2.14844 3.96094 2.14844H27.3984V25.5859C27.3984 26.1252 27.8357 26.5625 28.375 26.5625Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- end services banner -->
</template>