

<script setup>
const service_data = [
  {
    id: 1,
    title: " UI/UX Design",
  },
  {
    id: 2,
    title: " Branding Design",
  },
  {
    id: 3,
    title: " Marketing Asset",
  },
  {
    id: 4,
    title: " Development",
  },
  {
    id: 5,
    title: " Creative Art",
  },
];
</script>



<template>
  <!-- Start our services -->
  <section>
    <div class="container">
      <!-- start heading -->
      <div class="cs_section_heading cs_style_1">
        <div class="cs_section_heading_text">
          <div class="cs_section_subtitle anim_div_ShowZoom">Our Services</div>
          <h2 class="cs_section_title anim_heading_title">
            Comprehensive Digital Services & Transformation
          </h2>
        </div>
      </div>
      <!-- end heading -->
      <div class="cs_height_100 cs_height_lg_50"></div>
      <div class="row cs_cr_pr cs_row_gap_150">
        <div class="col-md-6 mb-4">
          <div class="h-100">
            <img
              src="~/assets/img/cp_services.jpg"
              class="w-100 h-100 anim_div_ShowLeftSide"
              alt="cp_services"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="anim_div_ShowRightSide">

            <div v-for="(item,i) in service_data" :key="i" class="cs_creative_protfolio cs_card_style_change">
              <div class="cs_card cs_style_1 cs_color_1">
                <div class="cs_card_right">
                  <div class="cs_card_right_in">
                    <h2 class="cs_card_title">
                      <a href="#" class=""> <span>0{{ i + 1 }} /</span> {{ item.title }}</a>
                    </h2>
                  </div>
                </div>
                <div class="cs_card_link_wrap">
                  <a href="#" class="cs_card_link">
                    <span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 30 30"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M0.340728 29.2063C0.722095 29.5875 1.34043 29.5875 1.72188 29.2063L29.0656 1.8625C29.4469 1.48106 29.4469 0.862698 29.0656 0.481253C28.6842 0.100002 28.0658 0.100002 27.6844 0.481253L0.340728 27.825C-0.0406592 28.2064 -0.0406592 28.8248 0.340728 29.2063Z"
                          fill="currentColor"
                        />
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M28.375 26.5625C28.9143 26.5625 29.3516 26.1252 29.3516 25.5859V1.17188C29.3516 0.632618 28.9143 0.195312 28.375 0.195312H3.96094C3.42168 0.195312 2.98438 0.632618 2.98438 1.17188C2.98438 1.71113 3.42168 2.14844 3.96094 2.14844H27.3984V25.5859C27.3984 26.1252 27.8357 26.5625 28.375 26.5625Z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 30 30"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M0.340728 29.2063C0.722095 29.5875 1.34043 29.5875 1.72188 29.2063L29.0656 1.8625C29.4469 1.48106 29.4469 0.862698 29.0656 0.481253C28.6842 0.100002 28.0658 0.100002 27.6844 0.481253L0.340728 27.825C-0.0406592 28.2064 -0.0406592 28.8248 0.340728 29.2063Z"
                          fill="currentColor"
                        />
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M28.375 26.5625C28.9143 26.5625 29.3516 26.1252 29.3516 25.5859V1.17188C29.3516 0.632618 28.9143 0.195312 28.375 0.195312H3.96094C3.42168 0.195312 2.98438 0.632618 2.98438 1.17188C2.98438 1.71113 3.42168 2.14844 3.96094 2.14844H27.3984V25.5859C27.3984 26.1252 27.8357 26.5625 28.375 26.5625Z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
              <div class="cs_hr_design"></div>
            </div> 
            
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- End our services -->
  <div class="cs_height_145 cs_height_lg_60"></div>
</template>

 