<template>
  <div class="app-expertise">
    <h2 class="block-title">
      A decade of expertise.
    </h2>
    <div class="img-wrap">
      <figure v-for="(exp, index) in expertises" :key="index">
        <img
          :src="require(`@/assets/images/${exp.img}`)"
          :alt="exp.title"
          class="mb-8"
          style="height: 74px;"
        />
        <figcaption class="title" v-if="exp.title == 'Year Established'">
          {{ exp.number }}
        </figcaption>
        <figcaption class="title" v-else>
          {{ stats[exp.key] }}
        </figcaption>
        <figcaption class="desc">{{ exp.title }}</figcaption>
      </figure>
    </div>
  </div>
</template>

<script>
import { heroStats } from '~/services/heroStats.js'

export default {
  name: 'Expertise',
  props: {},

  data: () => ({
    expertises: [
      {
        img: 'calendar.svg',
        number: '2010',
        title: 'Year Established',
      },
      {
        img: 'companies-covered.svg',
        number: '1,000+',
        title: 'Companies Covered',
        key: 'companies_count',
      },
      {
        img: 'icon-face-paper.svg',
        number: '13,000+',
        title: 'Shareholder Meetings',
        key: 'meetings_count',
      },
      {
        img: 'icon-pen-paper.svg',
        number: '71,000+',
        title: 'Voting Recommendations',
        key: 'resolutions_count',
      },
    ],
    stats: {
      companies_count: 0,
      meetings_count: 0,
      resolutions_count: 0,
    },
  }),

  methods: {
    async getStats() {
      const response = await heroStats()

      if (response && response.status === 200) {
        this.stats = response.data
      }
    },
  },
  mounted() {
    this.getStats()
  },
}
</script>
<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.app-expertise {
  @media (max-width: 1199.98px) {
    padding: 1rem 0 !important;
  }
  @media (max-width: 767.98px) {
    padding: 0px 20px !important;
  }
  .block-title {
    margin-top: 36px;
    font-weight: bold;
    font-size: 36px;
    margin-bottom: 46px;
    text-align: center;
    @media (max-width: 767.98px) {
      margin-top: 0px;
      font-size: 28px;
      margin-bottom: 26px;
      text-align: left;
    }
  }
  figcaption {
    &.title {
      @include font-family(inherit, 39px, $font-color-1, 700, 1);
      margin-top: 6px;
      text-align: left;
      @media (max-width: 991.98px) {
        font-size: 22px;
      }
    }
    &.desc {
      @include font-family(inherit, 13px, $font-color-1, 500, 1);
      margin-top: 1.5rem;
      @media (max-width: 767.98px) {
        text-align: left;
      }
    }
  }
  .img-wrap {
    @include flex(center, space-between);
    margin-left: -5px;
    margin-right: -5px;
    flex-flow: row;
    flex-wrap: wrap;
    text-align: center;
    figure {
      padding: 0 5px;
      @media (max-width: 767.98px) {
        width: 50%;
        margin-bottom: 40px;
      }
    }
  }
}
</style>
