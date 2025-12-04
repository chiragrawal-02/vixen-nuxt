

<script setup>

import CountUp from 'vue-countup-v3'

const service_data = [
  {
    id: 1,
    count: 99,
    title: `Research & Analyze`,
    des: `Welcome to our digital agency We specialize in helping your business most`
  },
  {
    id: 2,
    count: 85,
    title: `Wireframing`,
    des: `Welcome to our digital agency We specialize in helping your business most`
  },
  {
    id: 3,
    count: 80,
    title: `UI Design`,
    des: `Welcome to our digital agency We specialize in helping your business most`
  },
  {
    id: 4,
    count: 99,
    title: `Problem Solving`,
    des: `Welcome to our digital agency We specialize in helping your business most`
  },
]


</script>


<template>
 
        <!-- Start Skill & Specialist -->

        <section>
            <div class="container">
                <div class="cs_section_heading cs_style_1">
                    <div class="cs_section_heading_text">
                        <h2 class="cs_section_title_2 anim_heading_title">
                            Skill & Specialist
                        </h2>
                    </div>
                </div>
                <div class="cs_height_100 cs_height_lg_50"></div>
                <div class="cs_team_details cs_funfact">
                    <div v-for="(item, i) in service_data" :key="i" class="cs_funfact_max_w">
                        <div class="cs_funfact cs_style1">
                            <div class="cs_stroke_text me-4">
                                <span class="amin_auto_count">
                                  <count-up :end-val="item.count" class="d-inline"></count-up>
                                </span>%
                            </div>
                            <div class="cs_height_55 cs_height_lg_25"></div>
                            <div class="">
                                <h6>{{ item.title }}</h6>
                                <p>
                                     {{ item.des }}
                                </p>
                            </div>
                        </div>
                    </div> 
                </div>
            </div>
        </section>

        <!-- End Skill & Specialist -->
 
</template>
 