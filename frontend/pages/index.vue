<template>
  <div class="page-home" v-if="homePage">
    <!-- SECTION ONE -->
    <section class="section-1">
      <b-container>
        <b-row class="mb-25">
          <b-col lg="12" xl="8">
            <CarouselIndexH
              :bannerItems="homePage.banner_items"
              :linkedbannerItems="homePage.linked_banner_items"
            />
            <div class="mt-3"><Expertise /></div>
          </b-col>
          <b-col lg="12" xl="4">
            <!-- Search :placeholder="'Search for meetings'" / -->
            <Guideline />
            <div class="mt-3"><Livedemo /></div>
          </b-col>
        </b-row>
      </b-container>
    </section>

    <!-- SECTION SEVEN  -->
    <section class="section-7 dptb-1 pt-0" id="products">
      <b-container>
        <OurProducts />
      </b-container>
    </section>

    <!-- SECTION TWO -->
    <section class="section-2">
      <b-container>
        <b-row>
          <b-col lg="12" xl="6">
            <Trending :latestItems="homePage.latest_items" />
          </b-col>
          <b-col lg="12" xl="6">
            <Institutional :institutionalEyes="homePage.institutional_eyes" />
          </b-col>
        </b-row>
      </b-container>
    </section>

    <!-- SECTION FOUR  -->
    <section class="section-4 dptb-1">
      <b-container>
        <SectionFour />
      </b-container>
    </section>

    <section class="pt-0">
      <b-container>
        <Meeting />
      </b-container>
    </section>

    <!-- SECTION THREE  -->
    <section class="section-3 dptb-1">
      <b-container>
        <div class="box">
          <b-row>
            <b-col lg="12" xl="5">
              <IiasMedia :news="homePage.news_items" />
            </b-col>
            <b-col lg="12" xl="7">
              <CarouselV />
            </b-col>
          </b-row>
        </div>
      </b-container>
    </section>

    <Subscribe @focus-contact-us="focusContactUs" />
    <section class="section-8 dptb-1 pt-0" v-if="showContactUs">
      <b-container>
        <ContactUs id="contact-us" />
      </b-container>
    </section>
  </div>
</template>

<script>
import CarouselIndexH from '~/components/CarouselIndexH'
import Search from '~/components/Search'
import Guideline from '~/components/Guideline'
import Meeting from '~/components/Meetings'
import Livedemo from '~/components/Livedemo'
import Expertise from '~/components/Expertise'
import OurProducts from '~/components/OurProducts'
import ContactUs from '~/components/ContactUs'
import Trending from '~/components/Trending'
import Institutional from '~/components/Institutional'
import IiasMedia from '~/components/Iiasmedia'
import CarouselV from '~/components/CarouselIndexV'
import SectionFour from '~/components/SectionFour'
import SectionSix from '~/components/SectionSix'
import Subscribe from '~/components/Subscribe'
import homeQuery from '@/gql/queries/home.gql'

export default {
  layout: 'default',
  components: {
    CarouselIndexH,
    Search,
    Guideline,
    Meeting,
    Livedemo,
    Expertise,
    OurProducts,
    ContactUs,
    Trending,
    Institutional,
    IiasMedia,
    CarouselV,
    SectionFour,
    SectionSix,
    Subscribe,
  },

  head() {
    const title = `IiAS: India's leading corporate governance and proxy advisory firm`
    const description = `IiAS is a proxy advisory firm, dedicated to providing participants in the Indian market with independent opinion and research on corporate governance issues`
    return {
      title,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: description,
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content: title,
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content: description,
        },
      ],
    }
  },

  apollo: {
    homePage: {
      prefetch: true,
      query: homeQuery,
      update: data => {
        return data.homePage
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
  },

  data: () => ({
    homePage: null,
    showContactUs: false,
  }),

  methods: {
    focusContactUs() {
      this.showContactUs = true
      this.$nextTick(() => {
        var element = document.getElementById('contact-us')
        var elementPosition = element.getBoundingClientRect().top
        var offsetPosition = window.scrollY + elementPosition - 10
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        })
      })
    },
  },
}
</script>

<style lang="scss">
.page-home {
  .section-1 {
    padding: 24px 0;
    margin-bottom: 50px;
  }

  // .section-2 {
  //   margin-bottom: 5.625rem;
  //   @media (max-width: 991.98px) {
  //     margin-bottom: 25px;
  //   }
  // }

  .section-3 {
    .box {
      position: relative;
      @media (max-width: 767.98px) {
        padding: 0rem;
        border-radius: 4px;
      }
    }
    &.dptb-1 {
      @media (max-width: 767.98px) {
        padding-top: 30px;
      }
    }
  }
  .section-4 {
    @media (max-width: 991.98px) {
      padding: 2rem 0 !important;
    }
    .container {
      padding-left: 4rem;
      padding-right: 4rem;
      @media (max-width: 1199.98px) {
        padding: 0 1rem;
      }
    }
  }
  .section-5 {
    @media (max-width: 1199.98px) {
      padding: 1rem 0 !important;
    }
    .container {
      padding-left: 6rem;
      padding-right: 6rem;
      @media (max-width: 1199.98px) {
        padding: 0 1rem;
        text-align: center;
      }
    }
  }
  .section-7 {
    @media (max-width: 991.98px) {
      padding: 1rem 0;
    }
  }
  .section-8 {
    @media (max-width: 1199.98px) {
      padding: 1rem 0 !important;
    }
    .container {
      padding-left: 4rem;
      padding-right: 4rem;
      @media (max-width: 1199.98px) {
        padding: 0 1rem;
      }
    }
  }
}
.no-underline {
  text-decoration: none !important;
}
</style>
