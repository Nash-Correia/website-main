<template>
  <div class="md:px-64 md:mb-24 mb-10">
    <b-container v-if="sampleVotingReport">
      <div class="flex justify-center mt-8 mb-8">
        <h3 class="px-8 leading-10 text-4xl text-center font-normal">
          {{ sampleVotingReport.title }}
        </h3>
      </div>
      <div class="flex justify-center mb-8">
        <div
          class="prose text-xl min-w-full"
          v-html="$md.render(sampleVotingReport.content)"
        ></div>
      </div>
    </b-container>
  </div>
</template>

<script>
import sampleVotingReport from '@/gql/queries/sample-reports.gql'
import { CMS_URL } from '@/libs/constants.js'

export default {
  layout: 'ESG',

  head() {
    const title = `IiAS Sample Voting Reports`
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
    sampleVotingReport: {
      prefetch: true,
      query: sampleVotingReport,
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
  },

  data: () => ({
    sampleVotingReport: null,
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
  },
}
</script>

<style lang="scss"></style>
