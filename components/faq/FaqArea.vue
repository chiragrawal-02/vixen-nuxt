

<script setup>
const faq_data = [
  {
    id: "One",
    question: `What is the design process for branding?`,
    ans: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
  },
  {
    id: "Two",
    question: `What services does your agency offer?`,
    ans: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
  },
  {
    id: "Three",
    question: `How do you approach a new project?`,
    ans: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
  },
  {
    id: "Four",
    question: `How do you handle revisions or changes to a project?`,
    ans: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
  },
  {
    id: "Five",
    question: `How do you determine pricing for your services?`,
    ans: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
  },
  {
    id: "Six",
    question: `Do you offer any long-term support or maintenance for your projects?`,
    ans: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
  },
];

const activeIndex = ref(0);

const toggleAccordion = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index;
};
</script>



<template>
  <div class="cs_height_219 cs_height_lg_120"></div>
  <!-- Start  FAQ Header  -->
  <div class="container">
    <div class="cs_section_heading cs_style_1">
      <div class="cs_section_heading_text">
        <div class="mb-3 anim_text_writting">FAQ</div>
        <h2 class="cs_section_title anim_text_writting">
          Frequently Asked Questions
        </h2>
      </div>
    </div>
  </div>
  <!-- End  FAQ Header  -->
  <div class="cs_height_100 cs_height_lg_60"></div>

  <!-- Start Accordion Section-->
  <div class="container">
    <div class="cs_accordeon anim_div_ShowDowns">
      <div
        v-for="(item, i) in faq_data"
        :key="i"
        @click="toggleAccordion(i)"
        :class="`cs_accordion_item cs_color_1 ${i === activeIndex ? 'active cs_icon' : ''}`">
        <div class="cs_accordion_header">
          <p class="cs_accordion_title cs_m0" :id="`heading${item.id}`">
            {{ item.question }}
          </p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            :style="{ transform: i === activeIndex ? 'rotate(-90deg)' : 'none',}"
            viewBox="0 0 25 25"
            width="30">
            <path
              style="fill: #ffffff"
              d="m17.5 5.999-.707.707 5.293 5.293H1v1h21.086l-5.294 5.295.707.707L24 12.499l-6.5-6.5z"
              data-name="Right"
            />
          </svg>
        </div>

        <div :class="`cs_accordion_body ${i === activeIndex ? '' : 'd-none'}`">
          {{ item.ans }}
        </div>
      </div>
    </div>
  </div>
  <!-- End Accordion Section-->
  <div class="cs_height_150 cs_height_lg_60"></div>
</template>

 