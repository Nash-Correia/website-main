<template>
  <div class="page-institutional-eye">
    <b-container>
      <div class="text-center title">
        <h2 class="app-title">Institutional Eye</h2>
        <p>Our blogs and commentary on governance and ESG</p>
      </div>
      <div v-if="queryInfo" class="flex items-baseline mb-4">
        <p class="mr-4 text-xl">{{ queryInfo }}</p>
        <nuxt-link to="/institutional-eye" class="text-xl"> Clear </nuxt-link>
      </div>
      <Search placeholder="Search" v-model="searchQuery" @input="onSearch" />
      <div class="filter-section">
        <div
          class="filter-wrapper"
          v-click-outside="{ exclude: [], handler: 'onYearClickOutside' }"
        >
          <div
            class="filter-button"
            @click="isYearFilterOpen = !isYearFilterOpen"
          >
            <span class="filter-button-title">
              Year
            </span>
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="24"
                viewBox="0 0 26 24"
                fill="none"
              >
                <path
                  d="M17.755 8.6307L12.939 13.1542L8.12304 8.6307L6.64362 10.0233L12.939 15.9492L19.2344 10.0233L17.755 8.6307Z"
                  fill="#787878"
                />
              </svg>
            </span>
          </div>
          <div v-if="isYearFilterOpen" class="filter-dropdown is-open">
            <div class="filter-dd-inner">
              <div>
                <ul>
                  <li v-for="year in yearsList" :key="year">
                    <label>
                      <input
                        type="checkbox"
                        :value="year"
                        :checked="years.includes(year)"
                        :key="year"
                        @change="onFilterCheck('years', year)"
                      />
                      {{ year }}
                    </label>
                  </li>
                </ul>
              </div>
            </div>
            <div class="button-container">
              <div
                class="button"
                style="border: 1px solid #9E9E9E; background-color: white; color: #9E9E9E; margin-right: 10px;"
                @click="onClearYearFilter"
              >
                Clear
              </div>
              <div class="button" @click="onApplyYearFilter">
                Apply
              </div>
            </div>
          </div>
        </div>
        <div
          class="filter-wrapper category-filter"
          v-click-outside="{ exclude: [], handler: 'onCategoryClickOutside' }"
        >
          <div
            class="filter-button"
            @click="isCategoryFilterOpen = !isCategoryFilterOpen"
          >
            <span class="filter-button-title">
              Category
            </span>
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="24"
                viewBox="0 0 26 24"
                fill="none"
              >
                <path
                  d="M17.755 8.6307L12.939 13.1542L8.12304 8.6307L6.64362 10.0233L12.939 15.9492L19.2344 10.0233L17.755 8.6307Z"
                  fill="#787878"
                />
              </svg>
            </span>
          </div>
          <div v-if="isCategoryFilterOpen" class="filter-dropdown is-open">
            <div class="filter-dd-inner">
              <div>
                <ul>
                  <li v-for="category in categories" :key="category.id">
                    <label>
                      <input
                        type="checkbox"
                        :value="category.id"
                        :checked="selectedCategories.includes(category.id)"
                        @change="onFilterCheck('categories', category.id)"
                      />
                      {{ category.title }}
                    </label>
                  </li>
                </ul>
              </div>
            </div>
            <div class="button-container">
              <div
                class="button"
                style="border: 1px solid #9E9E9E; background-color: white; color: #9E9E9E; margin-right: 10px;"
                @click="onClearCategoryFilter"
              >
                Clear
              </div>
              <div class="button" @click="onApplyCategoryFilter">
                Apply
              </div>
            </div>
          </div>
        </div>
      </div>
      <pre></pre>
      <b-row>
        <b-col
          v-for="(article, index) in articles"
          :key="`article${index}`"
          cols="12"
          md="6"
          lg="4"
        >
          <b-img
            v-if="article.image && article.image.url"
            :src="article.image.url"
            alt="institutional image"
            fluid
            block
            style="border-radius: 10px; height: 245px; width: 415px; margin-bottom: 21px; box-shadow: 0px 6.1px 6.1px 0px rgba(0, 0, 0, 0.10);"
          ></b-img>
          <b-card class="content-list">
            <b-card-title>
              <div class="card-title">
                {{ article.title }}
              </div>
            </b-card-title>
            <small>
              {{
                $dateFns.format(new Date(article.publishedDate), 'dd MMMM y')
              }}
            </small>
            <div class="card-text" v-html="$md.render(article.content)"></div>
            <div class="card-view">
              <NuxtLink
                :to="`/institutional-eye/${article.slug}`"
                class="card-link"
              >
                View Post
              </NuxtLink>
            </div>
          </b-card>
        </b-col>
      </b-row>
      <div>
        <b-button
          class="outline-primary"
          :disabled="isPreviousDisabled"
          @click="onPreviousClick"
        >
          Newer posts
        </b-button>
        <b-button
          class="outline-success"
          :disabled="isNextDisabled"
          @click="onNextClick"
        >
          Older posts
        </b-button>
      </div>
    </b-container>
  </div>
</template>

<script>
import qs from 'qs'
import Search from '~/components/Search'
import categoriesQuery from '@/gql/queries/categories.gql'
import { getInstitutionalEyes, getInstitutionalEyesCount } from '~/api/axios.js'

export default {
  layout: 'custome',

  components: {
    Search,
  },

  head() {
    const title = `Institutional EYE: Commentary on corporate governance issues`
    const description = `IIAS opinion and research on corporate governance issues.`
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
    categories: {
      prefetch: true,
      query: categoriesQuery,
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
  },

  data: () => ({
    // LIST
    articles: [],

    //CATEGORIES
    categories: [],

    //BADGE
    badge: [
      {
        name: 'AM',
      },
      {
        name: 'AGMs',
      },
      {
        name: 'AOA',
      },
    ],
    searchQuery: '',
    iePage: 0,
    totalListCount: 0,
    limit: 10,

    isYearFilterOpen: false,
    years: [],
    tempYears: [],
    isCategoryFilterOpen: false,
    selectedCategories: [],
    tempCategories: [],
  }),
  asyncData(ctx) {
    const { page = 0, search = '', years = '', categories = '' } = ctx.query
    return {
      iePage: +page,
      searchQuery: search,
      years: years ? years.split(',').map(year => +year) : [],
      selectedCategories: categories ? categories.split(',') : [],
    }
  },
  methods: {
    updateQuery(query = {}) {
      this.$router.push({
        path: this.$route.path,
        query: { ...this.$route.query, ...query },
      })
    },
    onNextClick() {
      this.updateQuery({ page: this.iePage + 1 })
    },
    onPreviousClick() {
      this.updateQuery({ page: this.iePage - 1 })
    },
    onSearch(search) {
      this.updateQuery({ search: search, page: 0 })
      this.searchQuery = search
    },
    updateData() {
      this.fetchInstitutionalEyes()
      this.$apollo.queries.categories.refetch()
    },
    onFilterCheck(filterType, value) {
      if (filterType === 'years') {
        this.tempYears = this.tempYears.includes(value)
          ? this.tempYears.filter(e => e !== value)
          : [...this.tempYears, value]
      } else {
        this.tempCategories = this.tempCategories.includes(value)
          ? this.tempCategories.filter(e => e !== value)
          : [...this.tempCategories, value]
      }
    },
    onApplyYearFilter() {
      this.isYearFilterOpen = false
      this.years = [...this.tempYears]
      this.updateQuery({
        years: this.years.join(','),
      })
    },
    onApplyCategoryFilter() {
      this.isCategoryFilterOpen = false
      this.selectedCategories = [...this.tempCategories]
      this.updateQuery({
        categories: this.selectedCategories.join(','),
      })
    },
    onClearYearFilter() {
      this.isYearFilterOpen = false
      this.years = []
      this.tempYears = []
      this.updateQuery({
        years: '',
      })
    },
    onClearCategoryFilter() {
      this.isCategoryFilterOpen = false
      this.selectedCategories = []
      this.tempCategories = []
      this.updateQuery({
        categories: '',
      })
    },
    async fetchInstitutionalEyes() {
      const query = qs.stringify(this.filterQuery)
      const { data } = await getInstitutionalEyes(query)
      this.articles = data
      await this.fetchInstitutionalEyesCount()
    },
    async fetchInstitutionalEyesCount() {
      const query = qs.stringify(this.filterQuery)
      const { data } = await getInstitutionalEyesCount(query)
      this.totalListCount = data
    },
    onYearClickOutside() {
      this.isYearFilterOpen = false
    },
    onCategoryClickOutside() {
      this.isCategoryFilterOpen = false
    },
  },
  computed: {
    queryInfo() {
      if (
        this.searchQuery ||
        this.selectedCategories.length > 0 ||
        this.years.length > 0
      ) {
        let statement = `Found ${this.totalListCount} results`
        if (this.searchQuery) {
          statement += ` for query '${this.searchQuery}'`
        }
        if (this.selectedCategories.length > 0) {
          statement += ` under ${this.selectedCategories.length} categories`
        }
        if (this.years.length > 0) {
          statement += ` for years ${this.years.join(', ')}`
        }
        return statement
      } else {
        return null
      }
    },
    filterQuery() {
      let queryObject = {}
      let start = 0
      if (this.iePage > 0) {
        start = this.iePage * this.limit
      }
      queryObject = {
        _start: start,
        _limit: this.limit,
        _sort: 'publishedDate:DESC',
      }

      if (
        this.searchQuery ||
        this.selectedCategories.length > 0 ||
        this.years.length > 0
      ) {
        queryObject._where = {}

        if (this.selectedCategories.length > 0) {
          queryObject._where.category = this.selectedCategories
        }

        if (this.searchQuery) {
          queryObject._where['tags.title_contains'] = this.searchQuery
        }

        if (this.years.length > 0) {
          queryObject._where._or = []
          this.years.forEach(year => {
            queryObject._where._or.push({
              publishedDate_gte: `${year}-01-01`,
              publishedDate_lte: `${year}-12-31`,
            })
          })
        }
      }
      return queryObject
    },
    isPreviousDisabled() {
      return this.iePage === 0
    },
    isNextDisabled() {
      return (this.iePage + 1) * this.limit >= this.totalListCount
    },
    yearsList() {
      const today = new Date()
      const currentYear = today.getFullYear()
      const years = []
      for (let i = 0; i <= 13; i++) {
        years.push(currentYear - i)
      }

      return years
    },
  },
  watchQuery: true,
  watch: {
    iePage(val) {
      this.updateData()
    },
    searchQuery(val) {
      this.updateData()
    },
    years(val) {
      this.updateData()
    },
    selectedCategories(val) {
      this.updateData()
    },
    isYearFilterOpen(val, oldVal) {
      if (val === false && oldVal === true) {
        this.tempYears = []
      } else {
        this.tempYears = [...this.years]
      }
    },
    isCategoryFilterOpen(val, oldVal) {
      if (val === false && oldVal === true) {
        this.tempCategories = []
      } else {
        this.tempCategories = [...this.selectedCategories]
      }
    },
  },
  async mounted() {
    await this.fetchInstitutionalEyes()
  },
}
</script>

<style lang="scss" scoped>
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-institutional-eye {
  @media (max-width: 991.98px) {
    .row {
      flex-direction: column-reverse;
    }
  }
  .title {
    padding: 2rem 0;
    @media (max-width: 991.98px) {
      margin-bottom: 0;
    }
    .app-title {
      margin-bottom: 1rem;
      font-size: 3.25rem;
    }
    p {
      font-size: 1.5em;
    }
  }
  .card {
    border: 0;
    border-right: 0;
    margin-bottom: 1rem;
    &:last-child {
      margin-bottom: 0;
      @media (max-width: 991.98px) {
        margin-bottom: 1rem;
      }
    }
    .card-body {
      padding: 0;
      .card-title {
        @include font-family($body-font-family, 20px, #41979b, 600, 1);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
        small {
          display: block;
          font-size: 15.404px;
        }
      }
      .card-text {
        @include font-family(
          $body-font-family,
          0.8125em,
          $font-color-1,
          normal,
          1.5
        );
        margin-top: 18px;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .card-view {
        @include font-family($body-font-family, 18px, $font-color-3, 400, 1.5);
        height: 25px;
        width: 81px;
        margin-top: 18px;
        border-bottom: 1px solid $font-color-3;
        padding-bottom: 5px;
      }
    }
    &.card-list {
      width: 100%;
      border-radius: 16px;
      background-color: #f5f6fa;
      h3 {
        font-size: 1.875em;
        margin-bottom: 1rem;
        padding-left: 1.5rem;
      }
      .card-body {
        width: 100%;
        .list-group {
          .list-group-item {
            border: none;
            a {
              &.nuxt-link-active {
                @include font-family(
                  $body-font-family,
                  1em,
                  $font-color-1,
                  400,
                  1
                );
              }
            }
          }
        }
      }
    }
    &.content-list {
      margin-bottom: 36px;
      &:hover {
        .card-link {
          color: $primary-color;
        }
      }
    }
  }
  h3 {
    @include font-family($body-font-family, 1.875em, $font-color-1, 400, 1);
  }

  .search-by-tag {
    padding: 4rem 0;
    h3 {
      margin-bottom: 1rem;
    }
    .badge-group {
      .badge {
        margin-right: 0.5rem;
        padding: 0.7rem 1rem;
        background: #f3f3f4;
        border-radius: 8px;
        color: $font-color-1;
        &:last-child {
          margin-right: 0;
        }
      }
    }
  }

  // search box
  .search-box {
    .input-group {
      @include font-family(inherit, 1em, $font-color-1, bold, 1);
      height: 3rem;
      .btn {
        width: auto;
        font-size: 1em;
      }
    }
  }

  /** Filter dopwdonw */
  .filter-button {
    @include font-family($body-font-family, 15px, $font-color-1, 600, 1.5);
    height: auto;
    width: auto;
    border: 2px solid #e3e3e3;
    border-radius: 8px;
    padding: 8px 16px 8px 16px;
    cursor: pointer;
    margin-bottom: 2rem;
    width: 160px;
    display: flex;
    justify-content: space-between;
    & > span.filter-button-title {
      flex-grow: 1;
    }
  }
  .filter-dropdown {
    @media (max-width: 420px) {
      padding: 20px 10px;
      width: 100%;
    }
    border-radius: 8px;
    border: 3px solid #e3e3e3;
    background: #fff;
    visibility: hidden;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
    padding: 33px;
    position: absolute;
    top: 50px;
    opacity: 0;
    transform: translateY(20px);
    transition: 0.45s;
    label {
      cursor: pointer;
    }
    &.is-open {
      opacity: 1;
      transform: translateY(0);
      visibility: visible;
    }
  }
  .filter-heading {
    color: #41979b;
    font-weight: 600;
    margin-bottom: 12px;
    font-size: 20px;
  }
  .filter-dropdown ul li {
    height: 36px;
    margin-bottom: 4px;
  }
  .filter-section {
    display: flex;
    align-items: center;
  }
  .category-filter {
    margin-left: 10px;
  }
  .filter-wrapper {
    position: relative;
    z-index: 10;
  }
  .filter-dd-inner {
    display: flex;
  }
  .button-container {
    display: flex;
    justify-content: space-between;
    width: auto;
  }
  .button {
    font-weight: 600;
    height: 40px;
    width: 123px;
    padding: 7px 40px;
    color: white;
    background-color: #41979b;
    border-radius: 4px;
    cursor: pointer;
  }
}
.card-link {
  color: $font-color-3;
  &:hover {
    color: $font-color-3;
  }
}
</style>
