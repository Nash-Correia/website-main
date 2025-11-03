<template>
  <div class="app-products">
    <div class="box">
      <b-row>
        <b-col sm="12" md="6">
          <h2 class="app-title">
            Our<br />
            Products
          </h2>
        </b-col>
        <b-col sm="12" md="6" v-for="(exp, index) in expertises" :key="index">
          <nuxt-link v-if="exp.internal" :to="exp.link" class="no-underline">
            <b-card
              :img-src="require(`@/assets/images/${exp.img}`)"
              :img-alt="exp.title"
              :title="exp.title"
              img-left
              class="mb-3"
            >
              <b-card-text>{{ exp.desc }}</b-card-text>
            </b-card>
          </nuxt-link>

          <a v-else :href="exp.link" target="_blank" class="no-underline">
            <b-card
              :img-src="require(`@/assets/images/${exp.img}`)"
              :img-alt="exp.title"
              :title="exp.title"
              img-left
              class="mb-3"
            >
              <b-card-text>{{ exp.desc }}</b-card-text>
            </b-card>
          </a>
        </b-col>
      </b-row>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OurProducts',
  props: {},

  data: () => ({
    expertises: [
      {
        img: 'check-pad.svg',
        desc:
          'IiAS provides voting recommendations  on shareholder resolutions for more than 780 listed companies',
        title: 'Voting Advisory',
        link: '/voting-advisory',
        internal: true,
      },
      {
        img: 'pie.svg',
        desc:
          'Our cloud-based analytical tool, ADRIAN, captures relevant data on shareholder resolutions put up by companies in general meetings',
        title: 'Voting Analytics',
        link: 'https://www.iiasadrian.com',
        internal: false,
      },
      {
        img: 'calendar.svg',
        desc:
          'Our cloud-based solution which enables companies and investors to search and analyse pay data for directors across 500+ listed companies',
        title: 'Pay VS Performance',
        link: 'https://www.iiascompayre.com/introduction',
        internal: false,
      },
      {
        img: 'esg.svg',
        desc: 'Let IiAS help you integrate ESG with your investment process',
        title: 'ESG Advisory',
        link: '/esg',
        internal: true,
      },
      {
        img: 'check-note-pad.svg',
        desc:
          'The Indian Corporate Governance Scorecard is a joint initiative of IiAS, IFC and BSE',
        title: 'Governance Scorecard',
        link: '/governance-Scorecard',
        internal: true,
      },
    ],
  }),

  methods: {},
}
</script>
<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.app-products {
  @media (max-width: 767.98px) {
    margin-right: -15px;
    margin-left: -15px;
  }
  .box {
    padding: 4rem 3rem;
    border-radius: 40px;
    background-color: #eef0f5;
    position: relative;
    overflow: hidden;
    @media (max-width: 767.98px) {
      padding: 1rem;
      border-radius: 0px;
    }
    .card-body {
      padding: 2rem 0 0 1rem;
    }

    &:before {
      content: ' ';
      position: absolute;
      left: -10%;
      top: -10%;
      opacity: 0.1;
      width: 560px;
      height: 560px;
      border-radius: 100%;
      border: 80px solid #41979b;
    }
    .app-title {
      margin-bottom: 4rem;
      font-size: 60px;
      line-height: 72px;
      @media (max-width: 767.98px) {
        font-size: 30px;
        line-height: 40px;
        margin-bottom: 1.5rem;
      }
    }
    .row {
      margin-left: -20px;
      margin-right: -20px;
      > div {
        padding: 0 20px;
        &:nth-child(1),
        &:nth-child(2),
        &:nth-child(3),
        &:nth-child(4) {
          margin-bottom: 40px;
        }
        @media (max-width: 767.98px) {
          padding: 0 15px;
          margin-bottom: 12.5px !important;
          &:last-child {
            margin-bottom: 0 !important;
          }
        }
      }
    }
    .card {
      height: 100%;
      border: 0;
      background: white;
      border-radius: 22px;
      padding: 1rem 2rem;
      transition: all ease 0.3s;
      cursor: pointer;
      @media (max-width: 991.98px) {
        padding: 1rem;
        display: block;
        .card-img-left {
          max-width: 45px;
        }
        .card-body {
          padding: 1rem 0 0;
        }
      }
      .card-title {
        @include font-family(inherit, 1.8em, $font-color-1, bold, 1);
        margin-bottom: 1rem;
        @media (max-width: 991.98px) {
          font-size: 1.2rem;
        }
      }
      .card-text {
        color: $font-color-1;
        @media (max-width: 991.98px) {
          font-size: 0.8rem;
        }
      }
      &:hover {
        transform: scale(1.03);
        transform-origin: center;
        box-shadow: 0px 5px 16px 0px rgba(0, 0, 0, 0.08);
      }
    }
  }
}
</style>
