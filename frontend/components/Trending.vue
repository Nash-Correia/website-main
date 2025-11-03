<template>
  <div class="app-treanding dptb-1">
    <h2 class="app-title">
      Latest from IiAS
      <span class="seperator" />
    </h2>
    <VueSlickCarousel v-bind="settings">
      <div class="items" v-for="(item, index) in latestItems" :key="index">
        <b-card
          :title="item.title"
          v-if="item.image"
          :img-src="getCmsImageURL(item.image.url)"
          :img-alt="item.title"
          img-top
          tag="article"
          style="height: 200px; object-fit: cover"
        >
          <b-card-text
            class="card-text"
            v-html="$md.render(item.content)"
          ></b-card-text>

          <b-button
            :href="`institutional-eye/${item.slug}`"
            variant="primary brtl-0 icon"
          >
            Read more
            <b-icon-chevron-right class="ml-2" font-scale="0.7" />
          </b-button>
        </b-card>
      </div>
    </VueSlickCarousel>
  </div>
</template>

<script>
import VueSlickCarousel from 'vue-slick-carousel'
import 'vue-slick-carousel/dist/vue-slick-carousel.css'
// optional style for arrows & dots
import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css'
import { CMS_URL } from '@/libs/constants.js'
export default {
  name: 'Trending',
  components: { VueSlickCarousel },
  props: {
    latestItems: {
      type: Array,
      default: null,
    },
  },
  data() {
    return {
      settings: {
        dots: false,
        autoplay: true,
        focusOnSelect: false,
        // infinite: true,
        speed: 1500,
        slidesToShow: 2,
        slidesToScroll: 1,
        // loop: true,
        responsive: [
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 1,
            },
          },
        ],
      },
    }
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
.app-treanding {
  padding-bottom: 1rem !important;
  @media (max-width: 1199.98px) {
    padding: 12.5px 0 !important;
  }
  @media (max-width: 767.98px) {
    margin-right: -15px;
    margin-left: -15px;
  }
  .app-title {
    margin-bottom: 3rem;
    padding-left: 1.2rem;
    @media (max-width: 991.98px) {
      margin-bottom: 12.5px;
      text-align: center;
      .seperator {
        margin: 0 auto;
        margin-top: 12.5px;
      }
    }
  }
  .slick-slider {
    .items {
      padding: 0 12.5px;
      margin-bottom: 25px;
      .card {
        border-radius: 22px;
        background-color: #ffffff;
        border: 0;
        padding: 12.5px;
        overflow: hidden;
        cursor: pointer;
        transition: all ease 0.4s;
        margin-top: 12px;
        .card-body {
          padding: 25px 12.5px 12.5px 12.5px;
        }
        img {
          border-radius: 14px;
          min-height: 500;
        }
        h4 {
          @include font-family(
            $body-font-family,
            1.35em,
            $font-color-1,
            800,
            1.33
          );
          @include elipses;
        }
        p {
          @include font-family(
            $body-font-family,
            1em,
            $font-color-1,
            400,
            1.33
          );
          margin-bottom: 2rem;
        }
        .btn {
          display: none;
          border-radius: 18px;
        }
        &:hover {
          .btn {
            display: flex;
            width: 145px;
            height: 44px;
          }
        }
      }
    }
    .slick-list {
      overflow: inherit;
      .slick-slide {
        opacity: 0;
        visibility: hidden;
      }
      .slick-active {
        opacity: 1;
        visibility: visible;
        .card {
          box-shadow: 10px 20px 50px #203c401a;
          @media (max-width: 767.98px) {
            margin-right: -5px;
            margin-left: -5px;
          }
        }
      }
    }
    .slick-arrow {
      display: none !important;
    }
  }
}

.card-text {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
