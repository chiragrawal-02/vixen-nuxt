

<script setup>
 
import team_avatar_1 from "~/assets/img/teamsimg1.jpg";
import team_avatar_2 from "~/assets/img/teamsimg2.jpg";
import team_avatar_3 from "~/assets/img/teamsimg3.jpg";
import team_avatar_4 from "~/assets/img/teamsimg4.jpg";
import team_avatar_5 from "~/assets/img/teamsimg5.jpg";
import team_avatar_6 from "~/assets/img/teamsimg6.jpg";
import team_avatar_7 from "~/assets/img/teamsimg7.jpg";
import team_avatar_8 from "~/assets/img/teamsimg8.jpg";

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
	// team data
	{
		id: 5,
		img: team_avatar_5,
		avatar_name: "Bruce Stewart",
		designation: "PHP Developer",
	},
	{
		id: 6,
		img: team_avatar_6,
		avatar_name: "Joseph Whorton",
		designation: "UI/UX Designer",
	},
	{
		id: 7,
		img: team_avatar_7,
		avatar_name: "Gregory Terrell",
		designation: "Web Developer",
	},
	{
		id: 8,
		img: team_avatar_8,
		avatar_name: "Andrew Lopenza",
		designation: "UX Sketch Designer",
	},
];

</script>



<template>
  <div class="cs_height_219 cs_height_lg_120"></div>
  <!-- Start team Header -->
  <div class="container">
    <div class="cs_section_heading cs_style_1 cs_type_1">
      <div class="cs_section_heading_text">
        <h2 class="cs_section_title anim_text_writting">
          Our Excellence Team That Can Digitalize Your Brand
        </h2>
      </div>
    </div>
  </div>
  <!-- End team Header -->


  <div class="cs_height_100 cs_height_lg_60"></div>
      <section>
          <div class="container">
              <div class="cs_team_section anim_div_ShowDowns">
                  <div v-for="(item,i) in team_data.slice(0,4)" :key="i" class="cs_team_img">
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
              <div class="cs_height_20 cs_height_lg_20"></div>
              <div class="cs_team_section anim_div_ShowDowns">
                  <div v-for="(item,i) in team_data.slice(4,8)" :key="i" class="cs_team_img">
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
          </div>
      </section>


</template>

 