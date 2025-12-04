

<script setup>
 
 const  service_data = [
    {
      id: 1,
      title: "01 / UI/UX Design",
    },
    {
      id: 2,
      title: "02 / Branding Design",
    },
    {
      id: 3,
      title: "03 / Marketing Asset",
    },
    {
      id: 4,
      title: "04 / Development",
    },
    {
      id: 5,
      title: "05 / Creative Art",
    },
  ]

</script>



<template>
         <!-- Start Services Exploring the Evolution -->
         <section>
            <div class="container">
                <div class="cs_service_exploring">
                    <div class="cs_service_exploring_1">
                        <div class="cs_section_heading cs_style_1">
                            <div class="cs_section_heading_text">
                                <div class="cs_section_subtitle anim_div_ShowZoom">
                                    Services
                                </div>
                                <h2 class="cs_section_title anim_heading_title">
                                    Exploring the Evolution of Design Experiences
                                </h2>
                            </div>
                        </div>
                        <div class="cs_height_150 cs_height_lg_20"></div>

                        <ul class="cs_list_style_none cs_color_1 anim_div_ShowLeftSide">
                            <li v-for="(item,i) in service_data" :key="i">
                                <NuxtLink to="/service-details">
                                    <h3>{{ item.title }}</h3>
                                </NuxtLink>
                            </li> 
                        </ul>
                    </div>
                    <!-- img section -->

                    <div class="cs_service_exploring_2">
                        <div class="cs_service_exploring_img">
                            <div class="anim_div_ShowRightSide">
                                <img src="~/assets/img/services_exploring.jpg" class="cs_img" alt="services_exploring" />
                            </div>
                            <div class="cs_service_exploring_img_text cs_style_1 cs_color_1 anim_div_ShowDowns">
                                <img src="~/assets/img/sound_box_icon.jpg" alt="sound_box_icon" />
                                <h6 class="cs_white_color">
                                    Creating a Strong Brand Identity Through The Design
                                </h6>
                                <p class="cs_font_16">
                                    Welcome to our digital agency! We spec ialize in helping businesses like yours
                                    succeed Well come to our digital agency We specialize in helping businesses.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- End Services Exploring the Evolution -->
        <div class="cs_height_150 cs_height_lg_60"></div>
</template>
 