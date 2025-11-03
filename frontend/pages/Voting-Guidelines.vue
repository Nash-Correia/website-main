<template>
  <div class="page-contact">
    <b-container>
      <VotingGuidelines />
    </b-container>
  </div>
</template>

<script>
import VotingGuidelines from '~/components/VotingGuidelines'

export default {
  layout: 'custome',
  components: {
    VotingGuidelines,
  },

  head() {
    const title = `Voting Guidelines | Institutional Investor Advisory Services (IiAS)`
    const description = `The IiAS Voting Guidelines lists out the process to be followed and disclosures that IiAS will review while putting out a voting recommendation. `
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
}
</script>

<style lang="scss">
.page-contact {
  padding: 2rem 0 5rem 0;
}
</style>
