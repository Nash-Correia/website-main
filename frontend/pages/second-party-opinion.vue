<template>
  <div class="md:px-64 md:mb-24 mb-10">
    <b-container v-if="secondPartyOpinion">
      <div class="flex justify-center my-4">
        <b-img
          v-if="secondPartyOpinion.image && secondPartyOpinion.image.length"
          :src="getCmsImageURL(secondPartyOpinion.image[0].url)"
        />
      </div>
      <div class="flex justify-center mb-8">
        <h3 class="px-8 leading-10 text-4xl text-center font-normal">
          {{ secondPartyOpinion.title }}
        </h3>
      </div>
      <div class="flex justify-center mb-8">
        <div
          class="prose text-xl"
          v-html="$md.render(secondPartyOpinion.content)"
        ></div>
      </div>
    </b-container>
  </div>
</template>

<script>
import secondPartyOpinion from '@/gql/queries/secondPartyOpinion.gql'
import { CMS_URL } from '@/libs/constants.js'

export default {
  layout: 'ESG',

  head() {
    const title = `IiAS Second Party Opinion`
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
    secondPartyOpinion: {
      prefetch: true,
      query: secondPartyOpinion,
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
  },

  data: () => ({
    secondPartyOpinion: null,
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
