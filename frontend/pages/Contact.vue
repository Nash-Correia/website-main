<template>
  <div class="page-contact">
    <b-container>
      <ContactUs />
    </b-container>
  </div>
</template>

<script>
import ContactUs from '~/components/ContactUs'

export default {
  layout: 'custome',
  components: {
    ContactUs,
  },
}
</script>

<style lang="scss">
.page-contact {
  padding: 2rem 0 5rem 0;
}
</style>
