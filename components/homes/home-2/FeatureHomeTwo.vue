
<script setup>
 
 const subtitle = `Features`;
 const subtitle_2 = `Why Choose Us`;

 const title = `Elevating Your Business to the Next Level Expertise in Startup Agency Services`;
 const title_2 = `Maximizing Your Online Presence Digital Marketing Mastery`;

 const props = defineProps({
  style_2: Boolean
})

</script>


<template>

  <div v-if="!style_2" class="cs_height_150 cs_height_lg_60"></div>
  <!-- Start Feature  -->
  <section :class="`cs_shape_wrap_3 ${style_2 ? 'cs_gray_bg_20' : ''}`">
    <div v-if="style_2" class="cs_height_90 cs_height_lg_60"></div>
    <div v-if="!style_2" class="cs_shape_1">
      <svg width="138" height="118" viewBox="0 0 138 118" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.3">
          <path opacity="0.3" d="M61.0693 89.5549C72.1957 74.6168 102.936 49.6405 136.884 69.2405" stroke="#101010"
            stroke-width="2" />
          <path opacity="0.3" d="M74.4465 54.818C82.4465 40.8181 107.447 3.31795 135.251 18.0685" stroke="#101010"
            stroke-width="2" />
          <path opacity="0.3" d="M48.5117 82.305C55.8853 65.2002 62.1455 26.0906 28.1973 6.4906" stroke="#101010"
            stroke-width="2" />
        </g>
      </svg>
    </div>
    <div class="container">
      <div :class="`row ${style_2 ? 'flex-column flex-lg-row align-items-center' : ''}`">
        <div class="col-lg-8 col-12">
          <div class="cs_section_heading cs_style_1">
            <div class="cs_section_heading_text">
              <div class="cs_section_subtitle anim_div_ShowZoom">
                {{style_2 ? subtitle_2 : subtitle}}
              </div>
              <h2 class="cs_section_title anim_heading_title">
                {{style_2 ? title_2 : title}}
              </h2>
            </div>
          </div>
          <div v-if="!style_2" class="cs_height_70 cs_height_lg_20"></div>
          <div v-if="style_2" class="cs_height_70"></div>
          <div class="d-flex gap-4 align-items-center flex-wrap flex-lg-nowrap justify-content-center">
            <div class="anim_text">
              <p class="cs_font_16 cs_secend_section">
                Welcome to our digital agency! We specialize in helping businesses like yours
                succeed online. From website design and development to digital marketing and
                advertising, we have the tools. From website design and development to digital
                marketing and advertising,
                we have the toolsis. From website design and development. Welcome to our digital
                agency.
              </p>
              <div class="cs_service_back_btn">
                <a href="" class="cs_style_1 cs_color_1">
                  <span class="cs_font_18">Learn More</span>
                  <svg width="19" height="13" viewBox="0 0 19 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M18.5303 7.03033C18.8232 6.73744 18.8232 6.26256 18.5303 5.96967L13.7574 1.1967C13.4645 0.903806 12.9896 0.903806 12.6967 1.1967C12.4038 1.48959 12.4038 1.96447 12.6967 2.25736L16.9393 6.5L12.6967 10.7426C12.4038 11.0355 12.4038 11.5104 12.6967 11.8033C12.9896 12.0962 13.4645 12.0962 13.7574 11.8033L18.5303 7.03033ZM0 7.25H18V5.75H0V7.25Z"
                      fill="currentColor"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div class="cs_startup_agency cs_card cs_mr_left">
              <h6>Unique Design</h6>
              <div class="d-flex align-items-center">
                <div class="cs_hr"></div>
                <p class="cs_font_16 cs_normal cs_mp0 text-nowrap">
                  Award Winning Quality
                </p>
              </div>
              <p class="cs_font_16 cs_mp0">
                Digital of the day Mobile app excellence
              </p>
            </div>
          </div>
        </div>
        <div class="col-lg-4 col-12">
          <div class="cs_startup_agency">
            <div class="cs_startup_agency cs_card">
              <h6>Clean Code</h6>
              <div class="d-flex align-items-center">
                <div class="cs_hr"></div>
                <p class="cs_font_16 cs_normal cs_mp0 text-nowrap">
                  Award Winning Quality
                </p>
              </div>
              <p class="cs_font_16 cs_mp0">
                Digital of the day Mobile app excellence
              </p>
            </div>
            <div class="cs_startup_agency cs_card">
              <h6>User Testing</h6>
              <div class="d-flex align-items-center">
                <div class="cs_hr"></div>
                <p class="cs_font_16 cs_normal cs_mp0 text-nowrap">
                  Award Winning Quality
                </p>
              </div>
              <p class="cs_font_16 cs_mp0">
                Digital of the day Mobile app excellence
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="!style_2" class="cs_shape_2">
      <svg width="149" height="149" viewBox="0 0 149 149" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.23">
          <path
            d="M54.7532 1.16162C47.1932 42.2265 41.0646 48.3548 0 55.9147C41.065 63.4746 47.1932 69.6029 54.7532 110.668C62.3131 69.6029 68.4414 63.4746 109.506 55.9147C68.4414 48.3548 62.3128 42.2265 54.7532 1.16162Z"
            fill="#454545"></path>
          <path
            d="M114.179 78.1968C109.372 104.312 105.474 108.21 79.3584 113.018C105.474 117.825 109.372 121.723 114.179 147.838C118.987 121.723 122.885 117.825 149 113.018C122.884 108.21 118.987 104.312 114.179 78.1968Z"
            fill="#454545"></path>
        </g>
      </svg>
    </div>
  </section>
  <!-- End Feature -->
</template>