<template>
  <div class="app-layout custome-layout">
    <Header />
    <nuxt />
    <Joinemail title="Join our mailing list Never miss an update" />
    <Footer />
  </div>
</template>

<script>
import Header from '~/components/Header.vue'
import Joinemail from '~/components/Joinemail'
import Footer from '~/components/Footer.vue'

export default {
  components: {
    Header,
    Joinemail,
    Footer,
  },
}
</script>

<style lang="scss">
.custome-layout {
  header {
    .container {
      max-width: 100%;
    }
  }
}
</style>
