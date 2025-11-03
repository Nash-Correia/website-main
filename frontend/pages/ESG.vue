<template>
  <div class="mb-10 md:px-64 md:mb-24">
    <b-container v-if="esgPage">
      <div class="flex justify-center my-4">
        <b-img v-if="esgPage.image" :src="getCmsImageURL(esgPage.image.url)" />
      </div>
      <div class="flex justify-center mb-8">
        <h3 class="w-full text-2xl font-normal leading-10 text-center">
          {{ esgPage.title }}
        </h3>
      </div>
      <div class="flex justify-center mb-8">
        <div class="text-xl prose" v-html="$md.render(esgPage.content)"></div>
      </div>
    </b-container>
    <div class="page-container">
      <div class="flex justify-center text-xl">
        <strong>
          All ESG Reports
        </strong>
      </div>
      <div class="w-full flex justify-center items-center mt-8">
        <a :href="`${ADRIAN_URL}esg-report-summary/`" target="_blank">
          Buy ESG Rating for 200 Companies
        </a>
      </div>
      <div class="filter">
        <div>
          <input
            class="filter__input"
            type="text"
            name="company"
            id="company"
            placeholder="Search for company, isin, scrip code..."
            v-model="searchValue"
            @keydown.enter.stop="handleFilter"
          />
        </div>
        <select
          class="filter__select"
          name="report_year"
          id="report_year"
          v-model="currentYear"
          @change="onSelectedYear"
        >
          <option value="2023">2023 Report</option>
          <option value="2024">2024 Report</option>
        </select>
        <div></div>
      </div>
      <div class="cov-table mb-4" v-if="esgScores.length">
        <ul class="cov-head">
          <li style="text-align: center">Sr No</li>
          <li style="text-align: center">Company Name</li>
          <li style="text-align: center">ISIN</li>
          <!-- <li style="text-align: center">Scrip Code</li> -->
          <li style="text-align: center">ESG Sector</li>
          <!-- <li style="text-align: center">
            Disclosure adjusted ESG score
          </li> -->
          <!-- <li style="text-align: center">Rank</li> -->
          <li style="text-align: center">ESG Rating</li>
          <li style="text-align: center">{{ `${currentYear} Report` }}</li>
        </ul>
        <div class="cover-content-box">
          <ul
            class="cov-text"
            v-for="(score, index) in esgScores"
            :key="`esg-score-${score.uuid}`"
          >
            <li style="text-align: center">
              {{ (currentPage - 1) * perPage + index + 1 }}
            </li>
            <li style="text-align: center">{{ score.name }}</li>
            <li style="text-align: center">{{ score.isin }}</li>
            <!-- <li style="text-align: center">{{ score.bse_scrip_code }}</li> -->
            <li style="text-align: center">
              {{ score.esg_sector }}
            </li>
            <!-- <li style="text-align: center" class="blurred">
              100
            </li> -->
            <!-- <li style="text-align: center" class="blurred">
              13
            </li> -->
            <li style="text-align: center" class="blurred">
              A+
            </li>
            <li style="text-align: center">
              <a
                v-if="score.esg_report"
                :href="`${ADRIAN_URL}esg-report/${score.esg_report.uuid}/`"
                target="_blank"
              >
                Buy Now
              </a>
              <div v-else>-</div>
            </li>
          </ul>
        </div>
      </div>
      <div
        v-else
        style="text-align: center;padding: 80px 20px 160px;font-size: 18px;"
      >
        No Companies Found
        <br />
      </div>
      <b-pagination
        v-if="esgScores.length"
        v-model="currentPage"
        :total-rows="totalCount"
        :per-page="perPage"
        :hide-goto-end-buttons="false"
        @change="getEsgScores"
      ></b-pagination>
    </div>
  </div>
</template>

<script>
import esgQuery from '@/gql/queries/esg.gql'
import { CMS_URL, ADRIAN_URL } from '~/libs/constants.js'
import { fetchEsgScores } from '~/services/esgScores.js'
import ServicesIcon from '~/components/ServicesIcon.vue'
import ManufacturingIcon from '~/components/ManufacturingIcon.vue'

export default {
  layout: 'ESG',
  components: {
    ServicesIcon,
    ManufacturingIcon,
  },

  head() {
    const title = `IiAS ESG`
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
    esgPage: {
      prefetch: true,
      query: esgQuery,
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
  },

  async asyncData(ctx) {
    const response = await fetchEsgScores({ year: 2023, page: 1 })
    return {
      esgScores: response.data.results,
      totalCount: response.data.count,
      totalPages: response.data.total,
    }
  },

  data: () => ({
    ADRIAN_URL,
    esgPage: null,
    esgScores: [],
    totalCount: null,
    totalPages: null,
    currentPage: 1,
    perPage: 10,
    searchValue: '',
    currentYear: 2023,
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
    async search() {
      const response = await fetchEsgScores({
        year: this.currentYear,
        page: this.currentPage,
        ...(this.searchValue ? { search: this.searchValue } : {}),
      })
      this.esgScores = response.data.results
      this.totalCount = response.data.count
      this.totalPages = response.data.total
    },
    async handleFilter() {
      this.currentPage = 1
      this.search()
    },
    async getEsgScores(page = 1) {
      this.currentPage = page
      this.search()
    },
    async onSelectedYear(event) {
      this.search()
    },
  },
}
</script>

<style lang="scss" scoped>
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-container {
  padding: 0;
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
      li {
        width: 140px;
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
    .blurred {
      filter: blur(5px);
      user-select: none;
    }
  }
}

.filter {
  display: flex;
  align-items: center;
  margin-top: 40px;
  background-color: #f5f6fa;
  padding: 12px;
  border-radius: 6px;
  &__input {
    border: 1px solid #a6a6a6;
    padding: 4px 8px;
    border-radius: 6px;
    height: 36px;
    width: 300px;
    margin-right: 8px;
  }
  &__select {
    border: 1px solid #a6a6a6;
    padding: 4px 8px;
    border-radius: 6px;
    height: 36px;
    width: 200px;
    margin-right: 8px;
  }
  &___button {
    border: 0;
    border-radius: 6px;
    background-color: #41979b;
    padding: 8px 16px;
    margin-right: 8px;
    color: white !important;
  }
}
</style>
