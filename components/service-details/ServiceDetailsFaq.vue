

<script setup>
 
 const faq_data = [
    {
      id: 'One',
      question: `What is the design process for branding?`,
      answer: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
    },
    {
      id: 'Two',
      question: `What services does your agency offer?`,
      answer: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
    },
    {
      id: 'Three',
      question: `How do you approach a new project?`,
      answer: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
    },
    {
      id: 'Four',
      question: `How do you handle revisions or changes to a project?`,
      answer: `Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying conse quences lalin karar or one avoids a pain that produces no resultant pleasure.`,
    },
  ]

const activeIndex = ref(0);

const toggleAccordion = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index;
};


</script>


<template>
    <!-- Start Others Services List -->
    <div class="container">
            <div class="cs_service_details cs_type_2">
                <div class="cs_service_details_img">
                    <div class="cs_accordeon">

                        <div v-for="(item,i) in faq_data" :key="i" @click="toggleAccordion(i)" :class="`cs_accordion_item ${i === activeIndex ? 'active cs_icon' : ''}`">
                            <div class="cs_accordion_header">
                                <p class="cs_accordion_title cs_m0" :id="`heading${item.id}`">
                                    {{ item.question }}
                                </p>
                                <svg
                                :style="{ transform: i === activeIndex ? 'rotate(-90deg)' : 'none',}"
                                 xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25" width="30">
                                    <path
                                        d="m17.5 5.999-.707.707 5.293 5.293H1v1h21.086l-5.294 5.295.707.707L24 12.499l-6.5-6.5z"
                                        data-name="Right" />
                                </svg>
                            </div>

                            <div :class="`cs_accordion_body ${i === activeIndex ? '' : 'd-none'}`">
                                 {{ item.answer }}
                            </div>
                        </div> 

                    </div>
                </div>
                <div class="cs_service_details_text">
                    <div class="cs_specialization cs_section_heading cs_style_1">
                        <div class="cs_section_heading_text">
                            <h4 class="cs_section_title_4">Others Services List</h4>
                        </div>

                        <p>
                            Welcome to our digital agency! We specialize in helping businesses like yours succeed
                            online. From website design and development to digital marketing and advertising, we have
                            the tools and expertise to elevate your online presence.
                        </p>
                        <div>
                            <ul>
                                <li>Web Design & Development</li>
                                <li>Digital Marketing</li>
                                <li>Android & IOS Development</li>
                                <li>Digital Business Development</li>
                                <li>Web Design & Development</li>
                                <li>Digital Marketing</li>
                            </ul>
                        </div>
                    </div>
                    <div class="cs_back_to_services_btn">
                        <a href="#" class="cs_style_1">
                            <span>Back To Services Page</span>
                            <svg width="19" height="13" viewBox="0 0 19 13" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M18.5303 7.03033C18.8232 6.73744 18.8232 6.26256 18.5303 5.96967L13.7574 1.1967C13.4645 0.903806 12.9896 0.903806 12.6967 1.1967C12.4038 1.48959 12.4038 1.96447 12.6967 2.25736L16.9393 6.5L12.6967 10.7426C12.4038 11.0355 12.4038 11.5104 12.6967 11.8033C12.9896 12.0962 13.4645 12.0962 13.7574 11.8033L18.5303 7.03033ZM0 7.25H18V5.75H0V7.25Z"
                                    fill="currentColor"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
        <!-- End Others Services List -->
</template>