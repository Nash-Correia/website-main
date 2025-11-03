<template>
  <div class="page-media">
    <!-- SECTION 1 -->
    <section class="section-1">
      <b-container>
        <h2 class="app-title">Newsroom</h2>
        <b-row>
          <b-col md="4">
            <a href="#sec-2" v-smooth-scroll="{ duration: 1000 }">
              <b-card>
                <b-card-title>
                  IiAS in the
                  <br />News
                </b-card-title>
              </b-card>
            </a>
          </b-col>
          <b-col md="4">
            <a href="#sec-3" v-smooth-scroll="{ duration: 1000 }">
              <b-card class="card-videos">
                <b-card-title>Videos</b-card-title>
              </b-card>
            </a>
          </b-col>
          <b-col md="4">
            <a href="#sec-4" v-smooth-scroll="{ duration: 1000 }">
              <b-card>
                <b-card-title>Governance & ESG News</b-card-title>
              </b-card>
            </a>
          </b-col>
        </b-row>
      </b-container>
    </section>

    <!-- SECTION 2 -->
    <section class="section-2" id="sec-2">
      <b-container>
        <h2 class="app-title text-center">IiAS in the News</h2>
        <b-list-group>
          <b-list-group-item v-for="(item, index) in iiasInNews" :key="index">
            <span class="date">
              {{
                $dateFns.format(new Date(item.publishedDate), 'dd MMM, yyyy')
              }}
            </span>
            <div class="content">
              <h3>{{ item.title }}</h3>
              <a :href="item.siteLink" target="_blank">{{ item.siteName }}</a>
            </div>
          </b-list-group-item>
        </b-list-group>
        <b-pagination
          v-model="iiasInNewsCurrentPage"
          :total-rows="iiasInNewsCount"
          :per-page="perPage"
          :hide-goto-end-buttons="false"
        ></b-pagination>
      </b-container>
    </section>

    <!-- SECTION 3-->
    <section class="section-3" id="sec-3">
      <b-container>
        <h2 class="app-title text-center">Video Gallery</h2>
        <div class="video-wrap">
          <b-row>
            <b-col cols="12" md="9">
              <div v-if="videos.length">
                <client-only>
                  <youtube
                    :player-vars="{ autoplay: autoPlay }"
                    :video-id="videos[mainVideoIndex].videoId"
                    player-width="100%"
                  />
                </client-only>
                <h3>
                  {{ videos[mainVideoIndex].title }}
                </h3>
              </div>
            </b-col>
            <b-col cols="12" md="3">
              <VueSlickCarousel
                ref="c2"
                :asNavFor="$refs.c1"
                :slidesToShow="3"
                v-bind="slickOptions"
                :focusOnSelect="true"
                v-if="videos.length"
              >
                <div
                  v-for="(data, index) in videos"
                  :key="index"
                  class="cursor-pointer"
                  @click=";(autoPlay = 1), (mainVideoIndex = index)"
                >
                  <figure class="v-thumb">
                    <b-img :src="`${data.poster}`" />
                    <img
                      src="@/assets/images/play-white.svg"
                      alt="play button"
                      style="width: 40px"
                      class="play-btn"
                    />
                  </figure>
                </div>
              </VueSlickCarousel>
            </b-col>
          </b-row>
        </div>
      </b-container>
    </section>

    <!-- SECTION 4 -->
    <section class="section-4" id="sec-4">
      <b-container>
        <h2 class="app-title text-center">Governance & ESG News</h2>
        <b-list-group>
          <b-list-group-item
            v-for="(news, index) in governanceNews"
            :key="index"
          >
            <span class="date">{{
              $dateFns.format(new Date(news.publishedDate), 'dd MMM, yyyy')
            }}</span>
            <div class="content">
              <h3>{{ news.title }}</h3>
              <a :href="news.siteLink" target="_blank">{{ news.siteName }}</a>
            </div>
          </b-list-group-item>
        </b-list-group>
        <b-pagination
          v-model="governanceNewsCurrentPage"
          :total-rows="governanceNewsCount"
          :per-page="perPage"
          :hide-goto-end-buttons="false"
        ></b-pagination>
      </b-container>
    </section>
  </div>
</template>

<script>
import VueSlickCarousel from 'vue-slick-carousel'
import 'vue-slick-carousel/dist/vue-slick-carousel.css'
// optional style for arrows & dots
import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css'

import newsQuery from '@/gql/queries/media/news.gql'
import newsCount from '@/gql/queries/media/newsCount.gql'
import governanceNewsQuery from '@/gql/queries/media/governanceNews.gql'
import governanceNewsCount from '@/gql/queries/media/governanceNewsCount.gql'
import videosQuery from '@/gql/queries/media/videos.gql'
import { getThumbnailFromURL, getVideoIdFromURL } from '@/libs/utils/youtube'

export default {
  layout: 'custome',
  components: { getVideoIdFromURL, VueSlickCarousel },

  head() {
    const title = `Newsroom | Institutional Investor Advisory Services`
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

  apollo: {
    iiasInNewsCount: {
      prefetch: true,
      query: newsCount,
      update: data => data.iiasInNewsConnection.aggregate.count,
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
    iiasInNews: {
      prefetch: true,
      query: newsQuery,
      variables() {
        let start = 0
        if (this.iiasInNewsCurrentPage > 0) {
          start = (this.iiasInNewsCurrentPage - 1) * this.perPage
        }
        return {
          start,
          limit: this.perPage,
        }
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
    governanceNewsCount: {
      prefetch: true,
      query: governanceNewsCount,
      update: data => data.governanceNewsConnection.aggregate.count,
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
    governanceNews: {
      prefetch: true,
      query: governanceNewsQuery,
      variables() {
        let start = 0
        if (this.governanceNewsCurrentPage > 0) {
          start = (this.governanceNewsCurrentPage - 1) * this.perPage
        }
        return {
          start,
          limit: this.perPage,
        }
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
    videosData: {
      prefetch: true,
      query: videosQuery,
      update: data => {
        return data.videos
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
  },

  data: () => ({
    rows: 3,
    perPage: 5,
    currentPage: 1,
    slickOptions: {
      vertical: true,
      slidesToShow: 3,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            vertical: false,
            slidesToShow: 2,
          },
        },
      ],
    },
    iiasInNewsCurrentPage: 1,
    iiasInNewsCount: 0,
    iiasInNews: [],
    governanceNewsCurrentPage: 1,
    governanceNewsCount: 0,
    governanceNews: [],
    videosData: [],
    mainVideoIndex: 0,
    autoPlay: 0,
  }),

  computed: {
    videos() {
      var output = this.videosData.map(function(el) {
        var o = Object.assign({}, el)
        o.poster = getThumbnailFromURL(el.youtubeLink, 'hq')
        o.videoId = getVideoIdFromURL(el.youtubeLink)
        return o
      })
      return output
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-media {
  padding: 3rem 0;

  // SECTION 1
  .section-1 {
    text-align: center;
    .card {
      width: 100%;
      height: 267px;
      border-radius: 16px;
      background-image: linear-gradient(152deg, #8d9aaa 2%, #626a76 91%);
      flex: none;
      @media (max-width: 991.98px) {
        height: 200px;
      }
      @media (max-width: 767.98px) {
        margin-bottom: 1rem;
        height: auto;
      }
      .card-body {
        position: relative;
        &:before {
          content: ' ';
          position: absolute;
          right: -25%;
          top: -25%;
          opacity: 0.1;
          width: 200px;
          height: 200px;
          border-radius: 100%;
          border: 40px solid white;
        }
        .card-title {
          @include font-family($body-font-family, 2.4em, white, 600, 1.2);
          @include position(absolute, auto, auto, 0, 0);
          padding: 3.125rem;
          text-align: left;
          margin-bottom: 0;
          @media (max-width: 1199.98px) {
            padding: 1rem;
            font-size: 2.4em;
          }
          @media (max-width: 991.98px) {
            font-size: 1.6em;
          }
          @media (max-width: 767.98px) {
            position: static;
          }
        }
      }
      &.card-videos {
        background: $primary-color;
      }
    }
  }

  // SECTION 2, 4
  .section-2,
  .section-4 {
    padding: 5rem 0;
    @media (max-width: 767.98px) {
      padding: 2rem 0;
    }
    .list-group {
      max-width: 845px;
      margin: 0 auto;
      .list-group-item {
        @include flex(baseline, normal);
        flex-direction: row;
        border-left: 0;
        border-right: 0;
        padding: 2rem;
        &:hover {
          background: $grey;
        }
        .date {
          display: inline-flex;
          flex-wrap: nowrap;
          white-space: nowrap;
          @include font-family(
            $body-font-family,
            1em,
            $primary-color,
            400,
            1.5
          );
        }
        .content {
          padding-left: 3rem;
          @media (max-width: 767.98px) {
            padding-left: 1rem;
          }
          h3 {
            @include font-family(
              $body-font-family,
              1.125em,
              $font-color-1,
              bold,
              1.5
            );
          }
        }
      }
    }
    .pagination {
      margin-top: 3rem;
    }
  }

  // SECTION 3
  .section-3 {
    padding: 5rem 0;
    .video-wrap {
      max-width: 1000px;
      margin: 0 auto;
      h3 {
        @include font-family($body-font-family, 2em, $font-color-1, 400, 1.31);
        margin-top: 1rem;
        @media (max-width: 767.98px) {
          font-size: 1em;
          margin: 0.5rem 0;
        }
      }
      .row {
        margin-left: -18px;
        margin-right: -18px;
        justify-content: center;
        > div {
          padding: 0 18px;
          video {
            border-radius: 24px;
            outline: none;
            box-shadow: none;
          }
        }
      }
      .v-thumb {
        border-radius: 10px;
        overflow: hidden;
        img {
          max-width: 100%;
        }
      }
      .slick-slider {
        max-height: 527px;
        .slick-active {
          @media (max-width: 767.98px) {
            padding-left: 0.5rem;
          }
        }
        .slick-current {
          @media (max-width: 767.98px) {
            padding: 0;
            padding-right: 0.5rem;
          }
        }
      }
    }
    .play-btn {
      position: absolute;
      margin-top: -50%;
      left: 50%;
      transform: translate(-50%, 50%);
    }
  }

  // SECTION 2
  .section-2 {
    padding-top: 180px;
  }
}
.video-wrap {
  .slick-prev::before,
  .slick-next::before {
    color: #1f6063;
  }
}
</style>
