<template>
  <div class="page-webinars">
    <!-- SECTION 1 -->
    <section class="section-1" id="sec-1">
      <b-container>
        <h2 class="app-title text-center">Upcoming Webinars</h2>
        <b-list-group>
          <b-list-group-item
            v-for="(item, index) in upcomingWebinars"
            :key="index"
          >
            <span class="date">
              {{ $dateFns.format(new Date(item.date), 'dd MMM, yyyy') }}
            </span>
            <div class="content">
              <h3>{{ item.title }}</h3>
              <a
                v-if="item.registrationLink"
                :href="item.registrationLink"
                target="_blank"
                >Register</a
              >
            </div>
          </b-list-group-item>
        </b-list-group>
        <b-pagination
          v-model="upcomingCurrentPage"
          :total-rows="upcomingCount"
          :per-page="perPage"
          :hide-goto-end-buttons="false"
        ></b-pagination>
      </b-container>
    </section>

    <!-- SECTION 2 -->
    <section class="section-2" id="sec-2">
      <b-container>
        <h2 class="app-title text-center">Past Webinars</h2>
        <b-list-group>
          <b-list-group-item v-for="(item, index) in pastWebinars" :key="index">
            <span class="date">{{
              $dateFns.format(new Date(item.date), 'dd MMM, yyyy')
            }}</span>
            <div class="content">
              <h3>{{ item.title }}</h3>
              <a v-if="item.slides" :href="item.slides" target="_blank"
                >Slides</a
              >
            </div>
          </b-list-group-item>
        </b-list-group>
        <b-pagination
          v-model="pastCurrentPage"
          :total-rows="pastCount"
          :per-page="perPage"
          :hide-goto-end-buttons="false"
        ></b-pagination>
      </b-container>
    </section>
  </div>
</template>

<script>
import webinarsQuery from '@/gql/queries/webinars/webinars.gql'
import webinarsCount from '@/gql/queries/webinars/count.gql'

export default {
  layout: 'Webinars',

  head() {
    const title = `Webinars | Institutional Investor Advisory Services`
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
    upcomingCount: {
      prefetch: true,
      query: webinarsCount,
      update: data => data.webinarsConnection.aggregate.count,
      variables() {
        let startDate = new Date().toISOString().slice(0, 10)
        return {
          startDate,
        }
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
    upcomingWebinars: {
      prefetch: true,
      query: webinarsQuery,
      update: data => data.webinars,
      variables() {
        let start = 0
        if (this.upcomingCurrentPage > 0) {
          start = (this.upcomingCurrentPage - 1) * this.perPage
        }
        let startDate = new Date().toISOString().slice(0, 10)
        return {
          start,
          limit: this.perPage,
          startDate,
        }
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
    pastCount: {
      prefetch: true,
      query: webinarsCount,
      update: data => data.webinarsConnection.aggregate.count,
      variables() {
        let endDate = new Date().toISOString().slice(0, 10)
        return {
          endDate,
        }
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
    pastWebinars: {
      prefetch: true,
      query: webinarsQuery,
      update: data => data.webinars,
      variables() {
        let start = 0
        if (this.pastCurrentPage > 0) {
          start = (this.pastCurrentPage - 1) * this.perPage
        }
        let endDate = new Date().toISOString().slice(0, 10)
        let sort = 'date:desc'
        return {
          start,
          limit: this.perPage,
          endDate,
          sort,
        }
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
  },

  data: () => ({
    perPage: 15,
    upcomingCount: 0,
    upcomingCurrentPage: 1,
    upcomingWebinars: [],
    pastCount: 0,
    pastCurrentPage: 1,
    pastWebinars: [],
  }),
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-webinars {
  padding: 3rem 0;

  // SECTION 1, 2
  .section-1,
  .section-2 {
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
  // SECTION 1
  .section-1 {
    padding-top: 180px;
  }
}
</style>
