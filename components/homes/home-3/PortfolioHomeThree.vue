

<script setup>
 
import portfolio_img_1 from "~/assets/img/project_successfull_1.jpg";
import portfolio_img_2 from "~/assets/img/project_successfull_2.jpg";
import portfolio_img_3 from "~/assets/img/project_successfull_3.jpg";
import portfolio_img_4 from "~/assets/img/project_successfull_4.jpg";
import portfolio_img_5 from "~/assets/img/project_successfull_5.jpg";  

const portfolio_data  = [
	{
		id: 1,
		img: portfolio_img_1,
		title: "Project Task Management",
		des: "Digital Services / App Design",
	},
	{
		id: 2,
		img: portfolio_img_2,
		title: "Project Task Management",
		des: "Digital Services / App Design",
	},
	{
		id: 3,
		img: portfolio_img_3,
		title: "Project Task Management",
		des: "Digital Services / App Design",
	},
	{
		id: 4,
		img: portfolio_img_4,
		title: "Project Task Management",
		des: "Digital Services / App Design",
	},
	{
		id: 5,
		img: portfolio_img_5,
		title: "Project Task Management",
		des: "Digital Services / App Design",
	},	 

];
</script>


<template>
        <!--Start project successfull -->
        <section class="cs_primary_bg">
            <div class="cs_height_100 cs_height_lg_60"></div>
            <div class="container">
                <div class="cs_section_heading cs_style_1 cs_color_1 cs_type_2">
                    <div class="cs_section_heading_text">
                        <div class="cs_section_subtitle anim_div_ShowZoom">
                            Portfolio
                        </div>
                        <h2 class="cs_section_title cs_white_color anim_heading_title">
                            Some Recent Project We Successfully Done
                        </h2>
                    </div>
                </div>
                <div class="cs_height_100 cs_height_lg_60"></div>
                <div class="project_successfull" id="animated-thumbnails-gallery">


                    <a v-for="(item,i) in  portfolio_data" :key="i" href="#"
                        :class="`cs_portfolio project_successfull_${i+1} cs_style_1`">
                        <div class="cs_portfolio_img">
                            <img :src="item.img" alt="Thumb" />
                        </div>
                        <div class="cs_portfolio_overlay"></div>
                        <div class="cs_portfolio_info">
                            <h2 class="cs_portfolio_title">{{ item.title }}</h2>
                            <div class="cs_portfolio_subtitle cs_color_1">
                                {{ item.des }}
                            </div>
                        </div>
                    </a> 


                </div>
                <div class="cs_height_70 cs_height_lg_60"></div>
                <div class="text-center cs_center">
                    <NuxtLink to="/portfolio" class="cs_btn cs_style_1 cs_color_1">
                        <span>View All Project</span>

                        <svg width="19" height="13" viewBox="0 0 19 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M18.5303 7.03033C18.8232 6.73744 18.8232 6.26256 18.5303 5.96967L13.7574 1.1967C13.4645 0.903806 12.9896 0.903806 12.6967 1.1967C12.4038 1.48959 12.4038 1.96447 12.6967 2.25736L16.9393 6.5L12.6967 10.7426C12.4038 11.0355 12.4038 11.5104 12.6967 11.8033C12.9896 12.0962 13.4645 12.0962 13.7574 11.8033L18.5303 7.03033ZM0 7.25H18V5.75H0V7.25Z"
                                fill="currentColor"></path>
                        </svg>
                    </NuxtLink>
                </div>
            </div>
            <div class="cs_height_100 cs_height_lg_60"></div>
        </section>
        <!--End project successfull -->
        <div class="cs_height_150 cs_height_lg_60"></div>
</template>
 