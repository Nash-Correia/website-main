<template>
  <div class="page-about">
    <!-- SECTION 1 -->
    <section class="section-1" id="privacy">
      <b-container>
        <div v-for="(data, index) in privacy" :key="index">
          <h2 class="app-title text-center">{{ data.title }}</h2>
          <p>{{ data.desc }}</p>
        </div>
      </b-container>
    </section>
    <section class="section-2" id="useterm">
      <b-container>
        <div v-for="(data, index) in useterm" :key="index">
          <h2 class="app-title text-center">{{ data.title }}</h2>
          <p>{{ data.desc }}</p>
        </div>
      </b-container>
    </section>
    <section class="section-3" id="disclaimer">
      <b-container>
        <div v-for="(data, index) in disclaimer" :key="index">
          <h2 class="app-title text-center">{{ data.title }}</h2>
          <p>{{ data.desc }}</p>
        </div>
      </b-container>
    </section>
    <section class="section-4" id="returns">
      <b-container>
        <div v-for="(data, index) in returns" :key="index">
          <h2 class="app-title text-center">{{ data.title }}</h2>
          <p class="text-center">{{ data.desc }}</p>
        </div>
      </b-container>
    </section>
  </div>
</template>

<script>
export default {
  layout: 'custome',

  head() {
    const title = `Privacy Policy | Institutional Investor Advisory Services (IiAS)`
    return {
      title,
      meta: [
        {
          hid: 'og:title',
          name: 'og:title',
          content: title,
        },
      ],
    }
  },

  data: () => ({
    // privacy
    privacy: [
      {
        desc:
          'In general, this Website may be visited without revealing information about yourself. However, you should be aware that in order to access certain features of this Website, you may be invited to voluntarily provide information about yourself including your name, contact number and email address, which you warrant to be accurate. We will take all reasonable and appropriate steps to ensure your data is protected against unauthorised access, disclosure, destruction or alteration, but you should be aware and accept that internet transmission may not be secure and such transmission beyond our control is at your own risk. We do not sell or share any personally identifiable information volunteered on this Website to any third party. IiAS reserves the right to revise this policy or any part of it as and when deemed fit. Please check this page periodically for changes.  ',
        title: 'IiAS Website Privacy Policy',
      },
    ],

    // useterm
    useterm: [
      {
        desc:
          'IiAS Website Terms of Use Before using this Website, please read the following page carefully. By using our Website, you confirm that you have read, acknowledged and agree to be bound these terms and that you agree to comply with them. If you do not agree to the terms of use, please do not use this Website. All opinions expressed on this Website represent the views of the contributor at the time of preparation. These opinions may change from time to time. The information contained in this Website is for general information purposes only. It is neither intended to amount to advice on which you should rely on nor does it amount to any recommendation. Nothing on this Website constitutes an offer to sell, a solicitation, or an offer to buy, any investment, securities, funds, financial instruments, products or services, or to engage in any other transaction. Users should rely on their own judgment and take professional advice, wherever required, before acting on any information provided on this Website in any way. We may update the information on this Website from time to time - please note that we are under no obligation to update it. However, we cannot confirm that the information is accurate, complete or up-to-date at any given time. We may update, modify or remove information from time to time for business reasons. We may withdraw or remove what we provide on this Website, or close or suspend it, for business reasons. From time to time, we may restrict or suspend access to some parts of this Website, or the entire Website, for example for maintenance purposes. This Website may contain links to third party websites. These links are provided for your information and convenience only. Mere presence of the link or its listing on this Website should not be assumed as endorsement of any kind. We cannot guarantee that these links will work all the time and we have no control over availability of linked pages. Likewise, we have no control over the content of any third-party website and have not verified the accuracy of any content on such third-party website. IiAS is not responsible for the contents and reliability of the linked third-party websites and does not necessarily endorse the views expressed in them. Further, IiAS is not liable for the conduct of other users, links, or third parties and the risk of injury from the foregoing rests entirely with the user. In no event will IiAS be liable for any expense, loss or damage including, without limitation, indirect or consequential loss or damage, or any expense, loss or damage whatsoever arising from use, or loss of use, of data, arising out of or in connection with the use of this Website. These terms of use shall be governed by and construed in accordance with the Indian Laws. Any dispute arising under these terms shall be subject to the exclusive jurisdiction of the courts in Mumbai, India only. Subject to these Terms of Use, and for non-commercial and informational purposes only, you may: (i) access and view this Site and the Content, and (ii) make a limited number of prints, downloads and copies of the documents made available on this Website. Any other use of this Website or the content is not permitted.IiAS reserves the right to revise the Terms of use, as and when deemed fit. Please check this page periodically for changes. ',
        title: 'IiAS Website Terms of Use',
      },
    ],

    // disclaimer
    disclaimer: [
      {
        desc:
          'This website www.iiasadvisory.in and www.iias.in  (“website”) is the property of Institutional Investor Advisory Services India Limited (“IiAS”). Although we have taken reasonable steps to ensure that the information on this Website is accurate, we do not give or make any warranty or representation (whether express or implied) that any such information is accurate, timely, complete or available. We will not be liable to you for any loss or damage whatsoever and however it arises as a result of your use of or reliance on the information on this Website, or for your inability to access or use this Website for any period of time.We use reasonable efforts to ensure that this Website is free from viruses and other malicious or harmful content. However, we do not represent or warrant that your use of this Website (including any content on it or any third-party website accessible from it) will be error free, delay free, or will not cause damage to your computer or other device. It is your responsibility to ensure that you have the right equipment (including antivirus software) to use this Website safely. We will not be liable to any user for any loss or damage suffered by any person as a result of viruses or other harmful content accessed from or via this Website. ',
        title: 'IiAS Website Disclaimer',
      },
    ],

    // returns
    returns: [
      {
        desc:
          'As the payment is for the download of a single report, there is no refund. ',
        title: 'Return and Refund Policy',
      },
    ],
  }),
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-about {
  .container {
    margin: 3rem auto;
    max-width: 904px !important;
  }
  section {
    padding-top: 3rem;
  }
}
</style>
