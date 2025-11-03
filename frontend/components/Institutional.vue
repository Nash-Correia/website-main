<template>
  <div class="app-institutional">
    <div class="box">
      <a href="/institutional-eye">
        <h2 class="app-title">
          Institutional Eye
          <b-img
            :src="require(`@/assets/images/link.svg`)"
            style="width: 30px; height:20px; display:inline;"
          />
        </h2>
      </a>
      <perfect-scrollbar style="max-height: 530px">
        <nuxt-link
          v-for="(item, index) in institutionalEyes"
          :key="index"
          :to="`institutional-eye/${item.slug}`"
          class="no-underline"
        >
          <b-card
            v-if="item.image"
            :img-src="getCmsImageURL(item.image.url)"
            :img-alt="item.title"
            img-left
          >
            <b-card-title>{{ item.title }}</b-card-title>
            <b-card-text v-html="$md.render(item.content)"></b-card-text>
          </b-card>
        </nuxt-link>
      </perfect-scrollbar>
    </div>
  </div>
</template>

<script>
import { CMS_URL } from '@/libs/constants.js'
export default {
  name: 'Institutional',
  props: {
    institutionalEyes: {
      type: Array,
      default: null,
    },
  },

  methods: {
    getCmsImageURL(path) {
      if (!path) return
      if (path.includes('amazonaws.com')) {
        return path
      }
      path = path.replace('/', '') // remove trailing slash as API URL already has it
      return `${CMS_URL}${path}`
    },
  },
}
</script>

<style lang="scss" scoped>
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.app-institutional {
  background: #f0f1f6;
  padding: 8rem 3rem 5rem 3rem;

  @media (max-width: 1199.98px) {
    padding: 3rem;
    border-radius: 40px;
    margin-bottom: 1rem;
  }
  @media (max-width: 767.98px) {
    padding: 1rem;
    border-radius: 0px;
    margin-right: -15px;
    margin-left: -15px;
  }
  .box {
    padding: 1rem 0;
    border-radius: 12px;
    box-shadow: 10px 20px 50px 0 rgba(32, 60, 64, 0.1);
    background-color: #ffffff;
    h2 {
      font-size: 2em;
      margin-bottom: 1rem;
      padding: 1rem 2rem;
    }
    .card {
      border: 0;
      padding: 1rem 2rem;
      position: relative;
      cursor: pointer;
      &:hover {
        background: $grey;
      }
      &:last-child {
        margin-bottom: 0;
      }
      img {
        width: 85px;
        height: 79px;
        border-radius: 12px;
        border: solid 1px #707070;
      }
      .card-body {
        padding-top: 0;
        padding-bottom: 0;
        h4 {
          @include font-family(
            $body-font-family,
            1.25em,
            $font-color-1,
            700,
            1.2
          );
          margin-bottom: 0.2rem;
        }
        p {
          @include font-family(
            $body-font-family,
            0.8125em,
            $font-color-1,
            400,
            1.4
          );
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
      @media (max-width: 767.98px) {
        padding: 1rem;
        img {
          width: 60px;
          height: 60px;
        }
        .card-body {
          padding-left: 12px;
          padding-right: 0px;
        }
        h4 {
          font-size: 1.1rem !important;
        }
      }
    }
  }
}
</style>
