<template>
  <div class="page-contact">
    <b-container>
      <GovernanceScorecard />
    </b-container>
  </div>
</template>

<script>
import GovernanceScorecard from '~/components/GovernanceScorecard'

export default {
  layout: 'custome',
  components: {
    GovernanceScorecard,
  },

  head() {
    const title = `IiAS Governance Scorecard`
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
}
</script>

<style lang="scss">
.page-contact {
  padding: 2rem 0 5rem 0;
}
</style>
