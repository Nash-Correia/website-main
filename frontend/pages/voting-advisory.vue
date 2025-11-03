<template>
  <div class="data-sciences">
    <b-container>
      <VotingAdvisory />
    </b-container>
  </div>
</template>

<script>
import VotingAdvisory from '~/components/VotingAdvisory'

export default {
  layout: 'custome',
  components: {
    VotingAdvisory,
  },

  head() {
    const title = `IiAS Proxy Voting Advisory`
    const description = `IiAS is a SEBI registered proxy advisory firm. We currently provide voting recommendations on shareholder resolutions for more than 650 companies.`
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
.voting-advisory {
  padding: 2rem 0 5rem 0;
}
</style>
