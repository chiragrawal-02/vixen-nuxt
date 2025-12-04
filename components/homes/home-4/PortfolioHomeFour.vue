

<script setup>



import portfolio_img_1 from '~/assets/img/recent_project_1.jpg';
import portfolio_img_2 from '~/assets/img/recent_project_2.jpg';
import portfolio_img_3 from '~/assets/img/recent_project_3.jpg';
import portfolio_img_4 from '~/assets/img/recent_project_4.jpg';
import portfolio_img_5 from '~/assets/img/recent_project_5.jpg';
import portfolio_img_6 from '~/assets/img/recent_project_6.jpg';
import portfolio_img_7 from '~/assets/img/recent_project_7.jpg';
import portfolio_img_8 from '~/assets/img/recent_project_8.jpg';
import portfolio_img_9 from '~/assets/img/recent_project_9.jpg'; 

 

const portfolio_data  = [
  {
    id: 1,
    category: "UI Design",
    img: portfolio_img_1,
    title: "Project Task Management",
    subtitle: "Digital Services / App Design",
  },
  {
    id: 2,
    category: "UX Design",
    img: portfolio_img_2,
    title: "Project Task Management",
    subtitle: "Digital Services / App Design",
  },
  {
    id: 3,
    category: "Development",
    img: portfolio_img_3,
    title: "Project Task Management",
    subtitle: "Digital Services / App Design",
  },
  {
    id: 4,
    category: "Finance",
    img: portfolio_img_4,
    title: "Project Task Management",
    subtitle: "Digital Services / App Design",
  },
  {
    id: 5,
    category: "Finance",
    img: portfolio_img_5,
    title: "Project Task Management",
    subtitle: "Digital Services / App Design",
  },
  {
    id: 6,
    category: "Development",
    img: portfolio_img_6,
    title: "Project Task Management",
    subtitle: "Digital Services / App Design",
  },
  {
    id: 7,
    category: "UX Design",
    img: portfolio_img_7,
    title: "Project Task Management",
    subtitle: "Digital Services / App Design",
  },
  {
    id: 8,
    category: "UI Design",
    img: portfolio_img_8,
    title: "Project Task Management",
    subtitle: "Digital Services / App Design",
  },
  {
    id: 9,
    category: "Development",
    img: portfolio_img_9,
    title: "Project Task Management",
    subtitle: "Digital Services / App Design",
  },
]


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
          <!-- Start Some Recent Project  -->
          <section>
            <div class="container">
                <div class="cs_section_heading cs_style_1">
                    <div class="cs_section_heading_text">
                        <h2 class="cs_section_title anim_heading_title">
                            Some Recent Project
                        </h2>
                    </div>
                </div>
                <div class="cs_height_50 cs_height_lg_30"></div>
                <div class="row overflow-hidden">
                    <div class="col-md-12">
                        <div class="cs_creative_protfolio_menu anim_div_ShowZoom">
                          <ul> 
                              <li v-for="(item, i) in categories" :key="i"
                                @click="filterItems(item)"
                                :class="`${item === activeCategory ? 'active' : ''}`">
                                <span>{{ item }}</span>
                              </li>  
                          </ul>
                        </div>
                    </div>

                    <div>
                        <div class="cs_creative_protfolio_details row">

                          <div v-for="(item,i) in items" :key="i" class="col-md-4 cs_project_card cs_ui_design cs_development anim_div_ShowDowns">
                                <NuxtLink to="/portfolio-details">
                                    <div class="cs_project_card_img">
                                        <img :src="item.img" alt="recent_project_1" />
                                    </div>
                                    <div class="cs_project_card_text">
                                        <h6 class="cs_title">{{ item.title }}</h6>
                                        <p class="cs_subtitle">{{ item.subtitle }}</p>
                                    </div>
                                </NuxtLink>
                            </div> 
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- End Some Recent Project  -->
        <div class="cs_height_150 cs_height_lg_60"></div>
</template>

 