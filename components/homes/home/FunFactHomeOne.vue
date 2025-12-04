<script setup>

import CountUp from 'vue-countup-v3'

const counter_data = [
  {
    id: 1,
    title: `Project Completed`,
    number: 91,
  },
  {
    id: 2,
    title: `Happy customers`,
    number: 2,
  },
  {
    id: 3,
    title: `Years Experiences`,
    number: 21,
  },
  {
    id: 4,
    title: `Awards Achievement`,
    number: 42,
  },
]

const props = defineProps({
  style_2: Boolean,
  style_3: Boolean,
})

</script>



<template>

  <!-- Start FunFact -->
  <div class="container">
    <div class="row align-items-center">

      <div v-for="(item, i) in counter_data" :key="i" class="col-lg-3">
        <div class="cs_funfact cs_style1">
          <div :class="`cs_funfact_number me-4 ${style_2 ? 'cs_stroke_normal' : 'cs_stroke_text'}`">
            <div class="">
              <span id="count1" class="amin_auto_count">
                <count-up :end-val="item.number" class="d-inline"></count-up>

              </span>
            </div>
            <span v-if="i === 0">K</span>
            <span v-if="i === 1">K</span>
          </div>
          <div :class="`cs_funfact_text cs_primary_font ${style_2 ? 'cs_color_1' : ''}`">
            <p>{{ item.title }}</p>
          </div>
        </div>
      </div> 

    </div>
  </div>
  <!-- End FunFact -->
  <div v-if="!style_3" class="cs_height_150 cs_height_lg_60"></div>


</template>
