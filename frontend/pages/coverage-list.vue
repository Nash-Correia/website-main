<template>
  <div class="page-container" v-if="pageData">
    <h2 class="app-title text-center">{{ pageData.page_title }}</h2>
    <h3 class="text-center">{{ pageData.title }}</h3>
    <p class="text-intro" v-html="$md.render(pageData.description)"></p>
    <br />
    <br />

    <b-button
      type="submit"
      variant="primary d-block m-auto"
      @click="downloadFile"
      >Download Coverage List</b-button
    >
    <div style="margin-bottom: 200px;"></div>
  </div>
</template>

<script>
// import { companiesCovered } from '~/services/adrian.js'
import coverageListQuery from '@/gql/queries/coverageList.gql'

export default {
  head() {
    const title = `IiAS Coverage List`
    const description = `The IiAS coverage list extends to more than 800 companies, including all SENSEX and NIFTY companies, S&P BSE 200, NIFTY 200 companies, NIFTY MidCap 50, F&O stocks and companies`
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
    pageData: {
      prefetch: true,
      query: coverageListQuery,
      update: data => {
        return data.coverageList
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
      // result(result) {
      //   // console.log(result)
      //   return result.data.
      // },
    },
  },

  data: () => ({
    pageData: null,
    // companiesCovered: [],
    // currentPage: 1,
    // totalCount: null,
    // totalPages: null,
    // perPage: 10,
  }),

  mounted() {
    // this.getCompaniesCovered()
  },

  methods: {
    downloadFile() {
      console.log(this.pageData.coverageFile.url)
      if (
        this.pageData &&
        this.pageData.coverageFile &&
        this.pageData.coverageFile.url
      ) {
        window.href = window.open(this.pageData.coverageFile.url)
      }
    },
    // async getCompaniesCovered(page = 1) {
    //   const response = await companiesCovered(page)
    //   this.companiesCovered = response.data.results
    //   this.totalCount = response.data.count
    //   this.totalPages = response.data.total
    // },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-container {
  padding: 2rem 0 5rem 0;
  margin: auto;
  max-width: 1024px;
  .app-title {
    margin-bottom: 30px;
  }
  .text-intro {
    max-width: 845px;
    margin: 15px auto;
  }
}
.cov {
  &-table {
    background-color: #f5f6fa;
    border-radius: 16px;
    padding: 1rem;
    margin-top: 24px;
    ul {
      display: flex;
      padding: 15px 35px;
      margin: 0px;
      li:first-child {
        width: 100px;
      }
      li:nth-child(2) {
        width: 450px;
      }
      li:nth-child(3) {
        width: 200px;
      }
      li:nth-child(4) {
        width: 200px;
      }
    }
    .cover-content-box {
      background-color: #fff;
      border-radius: 12px;
    }
  }
  &-head {
    li {
      font-weight: 600;
      color: #2c2c4b;
    }
  }
  &-text {
    border-bottom: 1px solid rgba(44, 44, 75, 0.2);
    margin: 0px 15px;
    &:last-child {
      border: none;
    }
  }
}
.search-data {
  position: relative;
}
</style>
