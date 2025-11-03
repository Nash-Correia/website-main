<template>
  <div class="h-slider-home">
    <b-carousel
      id="carousel-1"
      v-model="slide"
      :interval="4000"
      indicators
      background="#ababab"
    >
      <b-carousel-slide
        v-for="(item, index) in combinedBanner"
        :key="`carousal-${index}`"
      >
        <template v-slot:img>
          <img
            v-if="item.image"
            class="d-block img-fluid w-100"
            :src="getCmsImageURL(item.image.url)"
            :alt="item.title"
          />
        </template>
        <h3>
          <div v-if="item.slug && !item.link">
            INSTITUTIONAL EYE
          </div>
        </h3>
        <p>{{ item.title }}</p>
        <h3>
          <!-- <div v-if="item.slug != esgGuideSlug">
            {{
              item.publishedDate
                ? $dateFns.format(new Date(item.publishedDate), 'MMMM dd')
                : item.date
                ? $dateFns.format(new Date(item.date), 'MMMM dd')
                : ''
            }}
          </div> -->
        </h3>
        <div v-if="item.slug">
          <nuxt-link :to="`institutional-eye/${item.slug}`" class="no-underline"
            ><b-button
              variant="primary brtl-0 mt-3 d-flex align-items-center justify-content-center"
            >
              Read more
              <b-icon-chevron-right class="ml-2" font-scale="0.7" /> </b-button
          ></nuxt-link>
        </div>
        <div v-else>
          <a :href="item.link" class="no-underline" target="_blank">
            <span class="read-more-link">
              Read more
              <b-icon-chevron-right class="ml-2" font-scale="0.7" />
            </span>
          </a>
        </div>
      </b-carousel-slide>
    </b-carousel>
  </div>
</template>

<script>
import { CMS_URL } from '@/libs/constants.js'
export default {
  name: 'CarouselIndexH',
  props: {
    bannerItems: {
      type: Array,
      default: () => [],
    },
    linkedbannerItems: {
      type: Array,
      default: () => [],
    },
  },
  computed: {
    combinedBanner() {
      return this.$props.linkedbannerItems.concat(this.$props.bannerItems)
    },
  },
  data() {
    return {
      slide: 0,
      sliding: null,
      esgGuideSlug: 'an-everyday-guide-to-esg',
    }
  },
  methods: {
    onSlideStart(slide) {
      this.sliding = true
    },
    onSlideEnd(slide) {
      this.sliding = false
    },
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

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.h-slider-home {
  border-radius: 22px;
  overflow: hidden;
  .carousel {
    img {
      @include position(absolute, 0, 0, 0, 0);
      @media (max-width: 767.98px) {
        min-height: 275px;
      }
    }
    .carousel-inner {
      position: relative;
      &:before {
        content: '';
        width: 100%;
        height: 100%;
        z-index: 2;
        @include position(absolute, 0, auto, auto, 0);
        /* Permalink - use to edit and share this gradient: https://colorzilla.com/gradient-editor/#000000+0,000000+42,000000+72,000000+100&1+0,0.47+42,0.05+73,0+100 */
        background: -moz-linear-gradient(
          left,
          rgba(0, 0, 0, 1) 0%,
          rgba(0, 0, 0, 0.47) 42%,
          rgba(0, 0, 0, 0.06) 72%,
          rgba(0, 0, 0, 0.05) 73%,
          rgba(0, 0, 0, 0) 100%
        ); /* FF3.6-15 */
        background: -webkit-linear-gradient(
          left,
          rgba(0, 0, 0, 1) 0%,
          rgba(0, 0, 0, 0.47) 42%,
          rgba(0, 0, 0, 0.06) 72%,
          rgba(0, 0, 0, 0.05) 73%,
          rgba(0, 0, 0, 0) 100%
        ); /* Chrome10-25,Safari5.1-6 */
        background: linear-gradient(
          to right,
          rgba(0, 0, 0, 1) 0%,
          rgba(0, 0, 0, 0.47) 42%,
          rgba(0, 0, 0, 0.06) 72%,
          rgba(0, 0, 0, 0.05) 73%,
          rgba(0, 0, 0, 0) 100%
        ); /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */
        filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#000000', endColorstr='#00000000',GradientType=1 ); /* IE6-9 */
      }
    }
    .carousel-caption {
      @include position(relative, 0, 0, 0, 0);
      max-width: 460px;
      text-align: left;
      padding: 2rem;
      z-index: 2;
      h3 {
        @include font-family(inherit, 0.85em, white, 300, 1.4);
        text-transform: uppercase;
        letter-spacing: 3px;
        margin: 0;
      }
      p {
        @include font-family(inherit, 2em, white, 600, 1.31);
        margin: 0.5rem 0;
        height: 123px;
        @media (max-width: 1199.98px) {
          font-size: 1.3rem;
        }
        @media (max-width: 991.98px) {
          font-size: 1rem;
          height: auto;
        }
      }
      .btn {
        width: 145px;
        height: 44px;
        border-radius: 0px 18px 18px 18px;
        margin-top: 3px;
      }
    }
    .carousel-indicators {
      bottom: 28px;
      li {
        width: 10px;
        height: 10px;
        background-color: #d5d5d5;
        border: 0;
        border-radius: 50px;
        opacity: 1;
        &.active {
          background: $primary-color;
        }
      }
      @media (max-width: 767.98px) {
        bottom: -5px;
      }
    }
    .read-more-link {
      width: 145px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      background-color: #41979b;
      color: #fff;
      padding: 8px 16px;
      border-radius: 0px 18px 18px 18px;
      margin-top: 1rem;
      font-size: 16px;
    }
  }
}
</style>
