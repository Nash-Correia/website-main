<template>
  <div class="page-institutional-eye" v-if="article">
    <section class="section-1 container">
      <h2 class="app-title">
        <span>INSTITUTIONAL EYE</span>
        {{ article.title }}
        <small>
          {{
            $dateFns.format(new Date(article.publishedDate), 'dd MMM, yyyy')
          }}</small
        >
      </h2>
      <div class="badge-wrap">
        <b-badge class="badge-facebook">
          <ShareNetwork
            network="facebook"
            :url="shareLink"
            :title="article.title"
            :description="article.excerpt || article.title"
          >
            <font-awesome-icon :icon="['fab', 'facebook']" class="mr-2" />Share
          </ShareNetwork>
        </b-badge>

        <b-badge class="badge-twitter">
          <ShareNetwork
            network="twitter"
            :url="shareLink"
            :title="article.title"
            :description="article.excerpt || article.title"
          >
            <font-awesome-icon :icon="['fab', 'twitter']" class="mr-2" />Tweet
          </ShareNetwork>
        </b-badge>
      </div>
      <div class="my-8">
        <b-img v-if="article.image" :src="article.image.url" />
      </div>
    </section>
    <section class="container section-2" v-if="article.content">
      <div class="prose prose-lg" v-html="$md.render(article.content)"></div>
      <br />
      <br />
      <ul class="tags-list">
        <li style="margin-right: 8px; font-weight: bold;">Tags:</li>
        <li class="tag-item" v-for="tag in article.tags" :key="tag.id">
          {{ tag.title }}
        </li>
        <ul></ul>
      </ul>
    </section>
  </div>
</template>

<script>
import query from '@/gql/queries/institutional-eyes/singlePost.gql'

export default {
  layout: 'custome',
  head() {
    if (!this.article) {
      return
    }

    const article = this.article
    const title = this.article.title
    const description = this.article.excerpt || this.article.title

    const image = article.image ? article.image.url : ''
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
          content: description,
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content: description,
        },
        { hid: 'description', name: 'description', content: article.excerpt },
        /* OpenGraph */
        { hid: 'og:title', property: 'og:title', content: article.title },
        {
          hid: 'og:site_name',
          property: 'og:site_name',
          content: 'IIAS Advisory',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: article.description,
        },
        { hid: 'og:image', property: 'og:image', content: image },
        /* twitter */
        {
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          name: 'twitter:site',
          content: '@IiASAdvisory',
        },
        {
          name: 'twitter:title',
          content: article.title,
        },
        {
          name: 'twitter:description',
          content: article.description,
        },
        {
          name: 'twitter:image',
          content: image,
        },
      ],
    }
  },
  apollo: {
    article: {
      prefetch: true,
      query,
      variables() {
        const { slug } = this.$route.params
        return {
          slug,
        }
      },
      update: data => {
        return data.institutionalEyeBySlug
      },
      error(error) {
        console.error(JSON.stringify(error.message))
      },
    },
  },
  data: () => ({
    article: null,
  }),

  computed: {
    shareLink() {
      return `https://www.iiasadvisory.com${this.$route.fullPath}`
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-institutional-eye {
  padding-top: 2rem;
  .badge-wrap {
    .badge {
      padding: 0.8rem 1rem;
      border-radius: 8px;
      border: solid 1px #e6e6e6;
      background: none;
      color: #1a243a;
      font-size: 1em;
      margin-right: 1rem;
      cursor: pointer;
      &:last-child {
        margin-right: 0;
      }
      .fa-facebook {
        color: #4267b2;
      }
      .fa-twitter {
        color: #1da1f2;
      }
      &:hover {
        svg {
          color: white;
        }
        color: white;
        &.badge-facebook {
          background: #4267b2;
        }
        &.badge-twitter {
          background: #1da1f2;
        }
      }
    }
  }
  .section-1 {
    .app-title {
      @include font-family($body-font-family, 2.75em, $font-color-1, 400, 1);
      margin-bottom: 1rem;
      span {
        text-transform: uppercase;
        display: block;
        margin-bottom: 1rem;
        @include font-family(
          $body-font-family,
          0.45454545454545453em,
          $primary-color,
          400,
          1
        );
      }
      small {
        text-transform: uppercase;
        margin-top: 1rem;
        display: block;
        @include font-family(
          $body-font-family,
          0.4090909090909091em,
          $font-color-1,
          400,
          1
        );
      }

      @media (max-width: 767.98px) {
        font-size: 1.5em;
        span {
          font-size: 0.6em;
        }
        small {
          font-size: 0.6em;
        }
      }
    }
  }
  .section-2 {
    .container {
      max-width: 904px;
      .badge-wrap {
        margin: 6rem 0 10rem 0;
      }
      h3 {
        font-size: 1.25em;
        margin-bottom: 0.5rem;
      }
      h4 {
        font-size: 1.5em;
        padding-top: 4rem;
        position: relative;
        margin-top: 5rem;
        &:before {
          content: '';
          display: block;
          width: 150px;
          height: 1px;
          background: $font-color-1;
          @include position(absolute, 0, auto, auto, 0);
        }
      }
      p {
        margin-bottom: 2rem;
      }
      ul {
        margin-bottom: 1rem;
        list-style: disc !important;
        padding-left: 1rem;
      }
    }
  }
}
.tags-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  > li.tag-item {
    margin-left: 6px;
    margin-right: 6px;
    background: #ddd;
    padding: 4px 12px;
    border-radius: 12px;
  }
}
</style>
