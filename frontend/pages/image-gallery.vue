<template>
  <div
    class="w-3/4 py-10 min-h-full mx-auto flex justify-center items-center gap-10 flex-wrap"
  >
    <div v-for="i in imageList" :key="i">
      <img
        :src="require(`@/assets/images/gallery/${i}`)"
        alt="gallery image"
        class="w-80"
      />
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    imageList: [],
  }),
  async mounted() {
    const imageContext = require.context(
      '@/assets/images/gallery',
      false,
      /\.(png|jpe?g|gif|svg)$/
    )
    this.imageList = imageContext.keys().map(key => key.split('/').pop())
    console.log('images', this.imageList)
  },
}
</script>

<style scoped></style>
