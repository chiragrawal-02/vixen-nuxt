


<script setup>
import portfolio_img_6 from "~/assets/img/portfolio_1.jpg";
import portfolio_img_7 from "~/assets/img/portfolio_2.jpg";
import portfolio_img_8 from "~/assets/img/portfolio_3.jpg";
import portfolio_img_9 from "~/assets/img/portfolio_5.jpg";
import portfolio_img_10 from "~/assets/img/portfolio_6.jpg";
import portfolio_img_11 from "~/assets/img/portfolio_7.jpg";

const portfolio_data = [
  // portfolio pages
  {
    id: 1,
    category: "UI Design",
    img: portfolio_img_6,
    title: "Project Task Management",
    des: "Digital Services / App Design",
  },
  {
    id: 2,
    category: "UX Design",
    img: portfolio_img_7,
    title: "Project Task Management",
    des: "Digital Services / App Design",
  },
  {
    id: 3,
    category: "Development",
    img: portfolio_img_8,
    title: "Project Task Management",
    des: "Digital Services / App Design",
  },
  {
    id: 4,
    category: "Finance",
    img: portfolio_img_9,
    title: "Project Task Management",
    des: "Digital Services / App Design",
  },
  {
    id: 5,
    category: "UX Design",
    img: portfolio_img_10,
    title: "Project Task Management",
    des: "Digital Services / App Design",
  },
  {
    id: 6,
    category: "UI Design",
    img: portfolio_img_11,
    title: "Project Task Management",
    des: "Digital Services / App Design",
  },
];

const categories = [
  "All",
  ...new Set(portfolio_data.map((item) => item.category)),
];

const activeCategory = ref("All");
const items = ref(portfolio_data);

const filterItems = (cateItem) => {
  activeCategory.value = cateItem;

  if (cateItem === "All") {
    items.value = portfolio_data;
  } else {
    const findItems = portfolio_data.filter(
      (findItem) => findItem.category === cateItem
    );
    items.value = findItems;
  }
};
</script>


<template>
  <div class="cs_height_219 cs_height_lg_120"></div>

  <!--Start Some Recent Project Titel  -->
  <section>
    <div class="container">
      <div class="cs_section_heading cs_style_1 cs_type_1">
        <div class="cs_section_heading_text">
          <h2 class="cs_section_title anim_text_writting">
            Some Recent Project We Successfully Done
          </h2>
        </div>
      </div>
    </div>
  </section>
  <!--End Some Recent Project Titel  -->
  <div class="cs_height_50 cs_height_lg_25"></div>

  <!-- Start Some Recent Project Show -->
  <section class="cs_ui_design">
    <div class="container">
      <div>
        <div class="row">
          <div class="cs_isotop_item_menu col-md-12"> 
            <ul class="anim_div_ShowZoom">
              <li
                v-for="(item, i) in categories"
                :key="i"
                @click="filterItems(item)"
                :class="`${item === activeCategory ? 'active' : ''}`">
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="cs_isotop_items_details row">
          <div v-for="(item, i) in items" :key="i" class="col-md-4 cs_item cs_ui_design cs_development">
            <NuxtLink to="/portfolio-details" class="cs_portfolio cs_style_1">
              <div class="cs_portfolio_img">
                <img
                  :src="item.img"
                  class="img-fluid"
                  alt="Thumb"
                />
              </div>
              <div class="cs_portfolio_overlay"></div>
              <div class="cs_portfolio_info">
                <h2 class="cs_portfolio_title">{{ item.title }}</h2>
                <div class="cs_portfolio_subtitle">
                  {{ item.des }}
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
      <div class="cs_height_70 cs_height_lg_30"></div>
      <div>
        <div class="cs_hero_btn_wrap text-center">
          <div class="cs_round_btn_wrap">
            <a href="#" class="cs_hero_btn cs_round_btn btn-item"><span></span> Load More</a>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- End Some Recent Project Show -->
</template>