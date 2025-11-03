<template>
  <div class="page-container">
    <h2 class="app-title text-center">IiAS Voting Recommendations</h2>
    <p class="text-intro text-center">
      The IiAS voting recommendations list covers to more than 1000 companies,
      including all SENSEX and NIFTY companies, S&P BSE 200, NIFTY 200
      companies, NIFTY MidCap 50, F&O stocks and companies where investors have
      sought our recommendations.
      <!-- <div class="search-data text-right">
          <input type="text" placeholder="nvnvnb">
          <b-button
            variant="primary brtl-0 mt-3 d-flex align-items-center justify-content-center"
          ></b-button>
      </div> -->
    </p>

    <div class="filter">
      <div>
        <select
          class="filter__input"
          name="meeting_type"
          id="meeting_type"
          v-model="filters.meeting_type"
        >
          <option :value="null" disabled>Meeting Type</option>
          <option value="AGM">AGM</option>
          <option value="EGM">EGM</option>
          <option value="CCM">CCM</option>
          <option value="POSTAL BALLOT">POSTAL BALLOT</option>
          <option value="NCM">NCM</option>
        </select>
        <input
          class="filter__input"
          type="text"
          name="company"
          id="company"
          placeholder="Search for company..."
          v-model="filters.company"
        />
      </div>
      <div>
        <button class="filter___button" @click="handleFilter">Search</button>
        <a href="#" @click.prevent="handleResetFilter">Reset Filters</a>
      </div>
    </div>

    <div class="cov-table" v-if="meetings.length">
      <ul class="cov-head">
        <li style="text-align: left">Sr No</li>
        <li style="text-align: left">Company Name</li>
        <li style="text-align: left">Date</li>
        <li style="text-align: left">Meeting Type</li>
        <li style="text-align: left">Recommendations</li>
      </ul>
      <div class="cover-content-box">
        <ul class="cov-text" v-for="(meeting, index) in meetings" :key="index">
          <li>{{ (currentPage - 1) * perPage + index + 1 }}</li>

          <li style="text-align: left">{{ meeting.company }}</li>
          <li class="text-left">
            {{ $dateFns.format(new Date(meeting.date), 'dd-MMM-yyyy') }}
          </li>
          <li>{{ meeting.category }}</li>
          <li style="text-align: center; width: 100px;">
            <a
              style="display:block"
              :href="`${ADRIAN_URL}mr/${meeting.id}`"
              target="_blank"
              >View</a
            >
          </li>
        </ul>
      </div>
    </div>
    <div
      v-else
      style="text-align: center;padding: 80px 20px 160px;font-size: 18px;"
    >
      No meetings found!
      <br />
      <a href="#" @click.prevent="handleResetFilter">Reset Filters</a>
    </div>

    <b-pagination
      v-if="meetings.length"
      v-model="currentPage"
      :total-rows="totalCount"
      :per-page="perPage"
      :hide-goto-end-buttons="false"
      @change="getmeetings"
    ></b-pagination>
  </div>
</template>

<script>
import { votingRecommendations } from '~/services/adrian.js'
import { ADRIAN_URL } from '~/libs/constants'

export default {
  head() {
    const title = `IiAS Voting Recommendations`
    const description = `The Voting recommendations covers more than 1000 companies, including all SENSEX and NIFTY companies, S&P BSE 200, NIFTY 200 companies, NIFTY MidCap 50, F&O stocks and companies`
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

  async asyncData(ctx) {
    const response = await votingRecommendations({})
    return {
      meetings: response.data.results,
      totalCount: response.data.count,
      totalPages: response.data.total,
    }
  },

  data: () => ({
    ADRIAN_URL,
    meetings: [],
    currentPage: 1,
    totalCount: null,
    totalPages: null,
    perPage: 10,
    filters: {
      meeting_type: null,
      company: null,
    },
  }),

  methods: {
    handleResetFilter() {
      this.filters = {
        meeting_type: null,
        company: null,
      }
      this.getmeetings()
    },
    async search(params) {
      const response = await votingRecommendations(params)
      this.meetings = response.data.results
      this.totalCount = response.data.count
      this.totalPages = response.data.total
    },
    async handleFilter() {
      this.currentPage = 1
      this.search({ page: 1, ...this.filters })
    },
    async getmeetings(page = 1) {
      this.search({ page })
    },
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
        min-width: 60px;
      }
      li:nth-child(2) {
        min-width: 400px;
      }
      li:nth-child(3) {
        min-width: 150px;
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
.filter {
  display: flex;
  justify-content: space-between;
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
    width: 260px;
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
