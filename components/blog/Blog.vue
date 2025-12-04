

<script setup> 

import blog_img_1 from "~/assets/img/post_1.jpg";
import blog_img_2 from "~/assets/img/post_2.jpg";
import blog_img_3 from "~/assets/img/post_3.jpg";
import blog_img_4 from "~/assets/img/post_4.jpg";
import blog_img_5 from "~/assets/img/post_5.jpg";
import blog_img_6 from "~/assets/img/post_6.jpg";
import blog_img_7 from "~/assets/img/post_7.jpg";
import blog_img_8 from "~/assets/img/post_8.jpg";
import blog_img_9 from "~/assets/img/post_9.jpg";

const blog_data  = [
  {
    id: 1,
    img: blog_img_1,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 2,
    img: blog_img_2,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 3,
    img: blog_img_3,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 4,
    img: blog_img_4,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 5,
    img: blog_img_5,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 6,
    img: blog_img_6,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 7,
    img: blog_img_7,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 8,
    img: blog_img_8,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
  {
    id: 9,
    img: blog_img_9,
    title: `Reasons Business Needs a Agency`,
    des: `The art of creative thinking could be a blog that explores the various ways in which people.`,
  },
]



</script>


<template>
  <div class="cs_height_219 cs_height_lg_120"></div>

  <!-- Start Bolg Section Title -->
  <section>
    <div>
      <div class="container">
        <div class="cs_section_heading cs_style_1 cs_type_1">
          <div class="cs_section_heading_text">
            <h2 class="cs_section_title anim_heading_title">
              New Day <br /> New Inspiration
            </h2>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- ENd Bolg Section Title -->
  <div class="cs_height_100 cs_height_lg_60"></div>

  <!-- Start Image card show -->
  <section>
    <div class="container">
      <div class="row">


        <div v-for="(item,i) in blog_data" :key="i" :class="`col-md-4 ${item.id === 2 ? 'mt-0 mt-md-5' : ''} ${item.id === 5 ? 'mt-0 mt-md-5' : ''} ${item.id === 8 ? 'mt-0 mt-md-5' : ''}`">
          <div class="anim_div_ShowDowns">
            <NuxtLink to="/blog-details" class="cs_blog cs_style_1">
              <div>
                <img :src="item.img" alt="post_1" />
              </div>
              <div class="cs_blog_info">
                <h6 class="cs_blog_title">{{ item.title }}</h6>
                <p class="cs_blog_subtitle">
                   {{ item.des }}
                </p>
              </div>
            </NuxtLink>
          </div>
        </div>
 
      </div>
      <div class="cs_height_100 cs_height_lg_60"></div>


      <div>
        <div class="cs_hero_btn_wrap text-center">
          <div class="cs_round_btn_wrap">
            <a href="#" class="cs_hero_btn cs_round_btn btn-item"><span></span> Load More</a>
          </div>
        </div>
      </div>

    </div>
  </section>
  <!-- End Image card show -->
</template>