

<script setup>

const service_data = [
  {
    id: 'one',
    title: "Understand",
    description: `Welcome to our digital agency We specialize in helping your business most`,
  },
  {
    id: 'Two',
    title: "Design",
    description: `Welcome to our digital agency We specialize in helping your business most`,
  },
  {
    id: 'Three',
    title: "Development",
    description: `Welcome to our digital agency We specialize in helping your business most`,
  },
  {
    id: 'Four',
    title: "Testing",
    description: `Welcome to our digital agency We specialize in helping your business most`,
  },
]
 
</script>



<template>
    <!-- start Our Working Process -->
    <section>
      <div class="container">
          <div class="cs_work cs_work_text">
              <h4 class="anim_heading_title">
                  Specialization & Working Process
              </h4>
              <p class="cs_mp0 anim_text">
                  Welcome to our digital agency! We specialize in helping businesses like yours succeed online.
                  From website design and development to digital marketing and advertising, we have the tools and
                  expertise to elevate your online presence.
              </p>
          </div>
          <div class="cs_height_80 cs_height_lg_40"></div>
          <!-- start working slider -->
          <div>
              <div class="cs_work cs_work_1">
                  <div class="cs_card_work cs_style_1">
                      <div v-for="(item,i) in service_data" :key="i" class="cs_card cs_mt_nthchild_0 anim_div_ShowLeftSide">
                          <div class="cs_card cs_style_1">
                              <div class="cs_posagation">
                                  <div class="cs_work_style_1"></div>
                                  <div class="cs_work_style_2"></div>
                              </div>
                              <div class="cs_stroke_number">
                                  <span>{{ item.id }}</span>
                              </div>
                          </div>

                          <h6 class="cs_work_title">{{ item.title }}</h6>
                          <p class="cs_work_subtitle">
                              {{ item.description }}
                          </p>
                      </div> 
                  </div>
              </div>
          </div>
          <!-- end working slider -->
      </div>
  </section>
  <!-- end Our Working Process -->
  <div class="cs_height_150 cs_height_lg_60"></div>
</template>