

<script setup>
 
 const service_data  = [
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
  <div class="cs_height_115 cs_height_lg_60"></div>
  <!-- start Our Working Process -->
  <section>
    <div class="cs_primary_bg">
      <div class="cs_height_135 cs_height_lg_70"></div>
      <div class="container">
        <!-- start working title -->
        <div class="cs_section_heading_hr cs_style_1 cs_color_1">
          <div class="cs_hr_design"></div>
          <div class="cs_section_heading cs_style_1 cs_color_1">
            <div class="cs_section_heading_text">
              <h2 class="cs_section_title anim_heading_title">
                Our Working Process
              </h2>
            </div>
          </div>
          <div class="cs_hr_design"></div>
        </div>
        <!-- end working title -->

        <div class="cs_height_100 cs_height_lg_70"></div>
        <!-- start working slider -->
        <div class="anim_div_ShowLeftSide">
          <div class="cs_work cs_work_1">
            <div class="cs_card_work cs_style_1 cs_color_1">

              <div v-for="(item,i) in service_data" :key="i" class="cs_card">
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
      <div class="cs_height_150 cs_height_lg_60"></div>
    </div>
  </section>
  <!-- end Our Working Process -->
</template>

 