<template>
  <div class="app-iiasmedia">
    <article>
      <a href="/news-room">
        <h3>
          IiAS in the News
          <b-img
            :src="require(`@/assets/images/link.svg`)"
            style="width: 30px; height:20px; display:inline;"
          />
        </h3>
      </a>
      <perfect-scrollbar style="max-height: 480px">
        <b-list-group>
          <b-list-group-item
            v-for="(item, index) in news"
            :key="index"
            :href="item.siteLink"
            target="_blank"
          >
            <strong>
              {{ item.siteName }}
              <em>{{
                $dateFns.format(new Date(item.publishedDate), 'MMM dd')
              }}</em>
            </strong>
            {{ item.title }}
          </b-list-group-item>
        </b-list-group>
      </perfect-scrollbar>
    </article>
  </div>
</template>

<script>
import { CMS_URL } from '@/libs/constants.js'
export default {
  name: 'IiasMedia',
  props: {
    news: {
      type: Array,
      default: null,
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.app-iiasmedia {
  @media (max-width: 1199.98px) {
    margin-bottom: 12.5px;
  }
  article {
    background: white;
    border-radius: 12px;
    box-shadow: 10px 20px 50px 0 rgba(32, 60, 64, 0.1);
    background-color: #ffffff;
    padding: 0 25px;
    @media (max-width: 767.98px) {
      padding: 15px;
    }
    h3 {
      @include font-family(
        $body-font-family,
        1.8125em,
        $font-color-1,
        bold,
        1.4
      );
      margin: 0;
      padding: 1rem;
    }
    .list-group {
      border: 0;
      border-radius: 0;
      padding: 0;
      .list-group-item {
        border-left: 0;
        border-right: 0;
        padding: 12.5px;
        cursor: pointer;
        strong {
          @include flex(normal, space-between);
          font-size: 1.125em;
          color: $font-color-1;
          em {
            font-style: normal;
            color: $primary-color;
            font-weight: 500;
            font-size: 0.6em;
          }
        }
        &:last-child {
          border: 0;
        }
        &:hover {
          background: $grey;
        }
      }
    }
  }
}
</style>
