<template>
  <div class="page-media-release">
    <b-container>
      <div class="title text-center">
        <h2 class="app-title">Media Releases</h2>
      </div>
      <div class="d-flex justify-content-center">
        <Search
          :class="'mb-5 w-4/6'"
          :placeholder="'Search Media Releases'"
          v-model="searchQuery"
          @input="onSearch"
        />
      </div>
      <div v-if="queryInfo" class="flex items-baseline mb-4">
        <p class="text-xl mr-4">{{ queryInfo }}</p>
        <b-button @click="onClear">Clear</b-button>
      </div>
      <div class="w-full" v-if="pressReleases.length">
        <div
          class="d-flex justify-content-center mb-4"
          v-for="release in pressReleases"
          :key="`release-${release.id}`"
        >
          <div class="w-1/5" v-if="release.date">
            {{ $dateFns.format(new Date(release.date), 'dd/MM/yyyy') }}
          </div>
          <div class="d-flex flex-column w-2/5">
            <a
              :href="
                release.link ||
                  `https://www.youtube.com/watch?v=${release.videoId}`
              "
              class="text-xl font-bold"
              target="_blank"
            >
              {{ release.heading }}
            </a>
          </div>
        </div>
      </div>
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
import Search from '~/components/Search'
import query from '@/gql/queries/press-releases/list.gql'
import prCount from '@/gql/queries/press-releases/count.gql'
import { CMS_URL } from '@/libs/constants'
export default {
  layout: 'custome',
  components: {
    Search,
  },
  data: () => ({
    pressReleases: [],
    searchQuery: '',
    iePage: 0,
    totalListCount: 0,
    limit: 10,
  }),
  asyncData(ctx) {
    const { page = 0, search = '' } = ctx.query
    return {
      iePage: +page,
      searchQuery: search,
    }
  },
  apollo: {
    pressReleases: {
      prefetch: true,
      query,
      error(error) {
        console.log(JSON.stringify(error.message))
      },
      variables() {
        let start = 0

        if (this.iePage > 0) {
          start = this.iePage * this.limit
        }

        return {
          start,
          search: this.searchQuery,
          limit: this.limit,
        }
      },
    },
    totalListCount: {
      prefetch: true,
      query: prCount,
      update: data => data.pressReleasesConnection.aggregate.count,
      error(error) {
        console.log(JSON.stringify(error.message))
      },
      variables() {
        return {
          search: this.searchQuery,
        }
      },
    },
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
      this.$apollo.queries.pressReleases.refetch()
      this.$apollo.queries.totalListCount.refetch()
    },
    // getCmsImageURL(path) {
    //   if (!path) return
    //   if (path.includes('amazonaws.com')) {
    //     return path
    //   }
    //   path = path.replace('/', '') // remove trailing slash as API URL already has it
    //   return `${CMS_URL}${path}`
    // },
    onClear() {
      this.searchQuery = ''
      this.updateQuery({ search: '' })
      this.iePage = 0
    },
  },
  computed: {
    queryInfo() {
      if (this.searchQuery) {
        return `Found ${this.totalListCount} results for query '${this.searchQuery}'`
      } else {
        return null
      }
    },
    isPreviousDisabled() {
      return this.iePage === 0
    },
    isNextDisabled() {
      return (this.iePage + 1) * this.limit >= this.totalListCount
    },
  },
  watch: {
    iePage(val) {
      this.updateData()
    },
    searchQuery(val) {
      this.updateData()
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-media-release {
  @media (max-width: 991.98px) {
    .row {
      flex-direction: column-reverse;
    }
  }
  .title {
    padding: 3rem 0;
    margin-bottom: 3rem;
    @media (max-width: 991.98px) {
      margin-bottom: 0;
    }
    .app-title {
      margin-bottom: 1rem;
    }
  }
}
</style>
