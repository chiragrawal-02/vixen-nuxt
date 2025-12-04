<script setup>

import team_avatar_1 from "~/assets/img/teamsimg1.jpg";
import team_avatar_2 from "~/assets/img/teamsimg2.jpg";
import team_avatar_3 from "~/assets/img/teamsimg3.jpg";
import team_avatar_4 from "~/assets/img/teamsimg4.jpg";


const team_data = [
  {
    id: 1,
    img: team_avatar_1,
    avatar_name: "Bruce Stewart",
    designation: "PHP Developer",
  },
  {
    id: 2,
    img: team_avatar_2,
    avatar_name: "Joseph Whorton",
    designation: "UI/UX Designer",
  },
  {
    id: 3,
    img: team_avatar_3,
    avatar_name: "Gregory Terrell",
    designation: "Web Developer",
  },
  {
    id: 4,
    img: team_avatar_4,
    avatar_name: "Andrew Lopenza",
    designation: "UX Sketch Designer",
  },

];

const title = "Excellence Team That Can Digitalize Your Brand";
const title_2 = "Our Excellence Team That Can Digitalize Your Brand";

const props = defineProps({
  style_2: Boolean,
  style_3: Boolean,
})



</script>


<template>
  <div v-if="!style_2" class="cs_height_150 cs_height_lg_60"></div>
  <div v-if="style_3" class="cs_height_150 cs_height_lg_30"></div>
  <!-- start our team -->
  <section>
    <div class="container">
      <div class="cs_section_heading cs_style_1 cs_type_1">
        <div class="cs_section_heading_text">
          <div class="cs_section_subtitle anim_div_ShowZoom">
            Our Team
          </div>
          <h2 class="cs_section_title anim_heading_title">
            {{style_2 ? title_2 : title}} 
          </h2>
        </div>
        <div class="cs_section_heading_right cs_btn_anim">
          <NuxtLink to="/team" class="cs_btn cs_style_1">
            <span>View All Member</span>
            <svg width="19" height="13" viewBox="0 0 19 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M18.5303 7.03033C18.8232 6.73744 18.8232 6.26256 18.5303 5.96967L13.7574 1.1967C13.4645 0.903806 12.9896 0.903806 12.6967 1.1967C12.4038 1.48959 12.4038 1.96447 12.6967 2.25736L16.9393 6.5L12.6967 10.7426C12.4038 11.0355 12.4038
                                          11.5104 12.6967 11.8033C12.9896 12.0962 13.4645 12.0962 13.7574 11.8033L18.5303 7.03033ZM0 7.25H18V5.75H0V7.25Z"
                fill="currentColor"></path>
            </svg>
          </NuxtLink>
        </div>
      </div>
      <div class="cs_height_100 cs_height_lg_60"></div>

      <!-- start teams images -->
      <div class="cs_team_section anim_blog">

        <div v-for="(item, i) in team_data" :key="i" class="cs_team_img">
          <NuxtLink to="/team-details">
            <img :src="item.img" alt="teamsimg1" />
            <div class="cs_portfolio_overlay"></div>
          </NuxtLink>

          <div class="cs_team_text">
            <NuxtLink to="/team-details">
              <h6 class="cs_team_text_title">{{ item.avatar_name }}</h6>
            </NuxtLink>
            <p class="cs_team_subtitle">{{ item.designation }}</p>
          </div>
        </div>

      </div>
      <!-- end teams images -->
    </div>
  </section>
  <!-- end our team -->
</template>