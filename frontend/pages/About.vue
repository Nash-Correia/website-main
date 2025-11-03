<template>
  <div class="page-about" v-if="aboutPage">
    <!-- SECTION 1 -->
    <section class="section-1">
      <b-container>
        <h2 class="app-title text-center">{{ aboutPage.contentTitle }}</h2>
        <p v-html="$md.render(aboutPage.pageContent)"></p>
      </b-container>
    </section>

    <!-- SECTION 2 -->
    <section class="section-2" id="mangemenet">
      <b-container class="mngment-card">
        <h2 class="app-title text-center">Management</h2>
        <b-card
          v-if="data.image"
          :img-src="getCmsImageURL(data.image.url)"
          :img-alt="data.name"
          img-left
          v-for="(data, index) in aboutPage.management"
          :key="index"
        >
          <b-card-title>
            {{ data.name }}
            <small>({{ data.designation }})</small>
          </b-card-title>
          <b-card-text>{{ data.description }}</b-card-text>
        </b-card>
      </b-container>
    </section>

    <!-- SECTION 3 -->
    <section class="section-3" id="directors">
      <b-container class="mngment-card">
        <h2 class="app-title text-center">Board of Directors</h2>
        <b-card
          v-if="data.image"
          :img-src="getCmsImageURL(data.image.url)"
          :img-alt="data.name"
          img-left
          v-for="(data, index) in aboutPage.bod"
          :key="index"
        >
          <b-card-title>
            {{ data.name }}
            <small>({{ data.designation }})</small>
          </b-card-title>
          <b-card-text>{{ data.description }}</b-card-text>
        </b-card>
      </b-container>
    </section>

    <!-- SECTION 4 -->
    <section class="section-4" id="policies">
      <b-container>
        <h2 class="app-title text-center">Policies</h2>
        <b-card
          img-alt="About image"
          img-left
          v-for="(data, index) in aboutPage.policies"
          :key="index"
        >
          <b-card-title>
            <span>{{ data.title }}</span>
          </b-card-title>
          <div>
            <b-card-text>{{ data.description }}</b-card-text
            ><a
              v-if="data.file && data.file.url"
              class="card-link"
              :href="getCmsImageURL(data.file.url)"
              target="_blank"
              >Read Policy</a
            >
          </div>
        </b-card>
      </b-container>
    </section>

    <!-- SECTION 5 -->
    <section class="section-5" id="disclosures">
      <b-container>
        <h2 class="app-title text-center">Disclosures</h2>
        <b-card
          img-alt="About image"
          img-left
          v-for="(data, index) in aboutPage.disclosures"
          :key="index"
        >
          <b-card-title>
            <span>{{ data.title }}</span>
          </b-card-title>
          <div>
            <b-card-text v-html="$md.render(data.description)"></b-card-text
            ><a
              v-if="data.file && data.file.url"
              class="card-link"
              :href="getCmsImageURL(data.file.url)"
              target="_blank"
              >Read More</a
            >
          </div>
        </b-card>
      </b-container>
    </section>
  </div>
</template>

<script>
import aboutQuery from '@/gql/queries/about.gql'
import { CMS_URL } from '@/libs/constants.js'

export default {
  layout: 'custome',

  head() {
    const title = `About | Institutional Investor Advisory Services (IIAS)`
    const description = `IIAS has a well balanced team, comprising senior individuals from the industry.`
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
    aboutPage: {
      prefetch: true,
      query: aboutQuery,
      update: data => {
        return data.aboutPage
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
      result(result) {
        this.$nextTick(() => {
          if (this.$route.hash) {
            document
              .getElementById(this.$route.hash.slice(1))
              .scrollIntoView({ behavior: 'smooth' })
          }
          this.updateHrefs()
        })
      },
    },
  },

  data: () => ({
    aboutPage: null,
  }),

  methods: {
    getCmsImageURL(path) {
      if (!path) return
      if (path.includes('amazonaws.com')) {
        return path
      }
      path = path.replace('/', '') // remove trailing slash as API URL already has it
      return `${CMS_URL}${path}`
    },
    updateHrefs() {
      var links = document.getElementsByTagName('a')
      for (var i = 0; i < links.length; i++) {
        if (/^(https?:)?\/\//.test(links[i].getAttribute('href'))) {
          links[i].target = '_blank'
        }
      }
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-about {
  .container {
    max-width: 904px !important;
    p {
      @include font-family($body-font-family, 1em, $font-color-1, 500, 1.5);
    }
    ul {
      > li {
        @include font-family($body-font-family, 1em, $font-color-1, 500, 1.5);
        @include flex(center, normal);
        svg {
          margin-right: 0.5rem;
          color: $primary-color;
        }
      }
    }
  }
  section {
    padding: 3rem 0rem;
    @media (max-width: 767.98px) {
      padding: 2rem 0rem;
    }
    &.section-1 {
      p {
        margin-bottom: 1rem;
      }
    }

    // CRD LIST
    h2 {
      margin-bottom: 4rem;
      @media (max-width: 991.98px) {
        margin-bottom: 2rem;
      }
    }
    .card {
      border: 0;
      border-right: 0;
      align-items: flex-start;
      margin-bottom: 5rem;
      @media (max-width: 767.98px) {
        margin-bottom: 2rem;
      }
      @media (max-width: 575.98px) {
        display: block;
      }
      &:last-child {
        margin-bottom: 0;
      }
      .card-img-left {
        border-radius: 10px;
        @media (max-width: 767.98px) {
          width: 75px;
        }
        @media (max-width: 575.98px) {
          margin-bottom: 1rem;
        }
      }
      .card-body {
        padding: 0;
        padding-left: 2rem;
        @media (max-width: 767.98px) {
          padding-left: 0.5rem;
        }
        @media (max-width: 575.98px) {
          padding: 0;
        }
        .card-title {
          @include font-family($body-font-family, 1.5em, $font-color-1, 600, 1);
          margin-bottom: 0.5rem;
          a {
            color: $font-color-1;
            text-decoration: none;
            &:hover {
              color: $primary-color;
            }
          }
          small {
            font-size: 0.7em;
            font-weight: 500;
          }
        }
        .card-text {
          @include font-family(
            $body-font-family,
            0.8125em,
            $font-color-1,
            500,
            1.5
          );
        }
      }
    }

    &.section-4,
    &.section-5 {
      .card {
        margin-bottom: 2rem;
        .card-body {
          padding: 0;
        }
      }
    }
    &.section-6 {
      .app-title {
        font-size: 2em;
        line-height: 1.5;
        max-width: 355px;
      }
    }
  }
}
.mngment-card {
  .card {
    img {
      min-width: 150px;
    }
  }
}
.card-link {
  color: #41979b;
  &:hover {
    color: #1f6063;
    text-decoration: underline;
  }
}
</style>
