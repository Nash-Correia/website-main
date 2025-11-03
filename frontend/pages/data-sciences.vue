<template>
  <div class="data-sciences">
    <b-container>
      <DataScience />
    </b-container>
  </div>
</template>

<script>
import DataScience from '~/components/DataScience'

export default {
  layout: 'custome',
  components: {
    DataScience,
  },

  head() {
    const title = `Data Sciences | Institutional Investor Advisory Services (IiAS)`
    const description = `Data is the new oil in today's world. We constantly strive to provide our clients  analytical insights that can help them make informed decisions.`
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
.data-sciences {
  padding: 2rem 0 5rem 0;
}
</style>
