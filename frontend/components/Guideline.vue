<template>
  <div>
    <div style="display: flex;justify-content: flex-end;">
      <a
        target="_blank"
        href="https://old.iiasadvisory.com/"
        style="display:block; margin-bottom: 16px;text-align: right;background-color: #8892a0;color: #fff;padding: 8px 10px;font-size:14px; border-radius: 10px;display: inline-block;/*! float: right; */cursor: pointer;"
        >Visit Old Website >
      </a>
    </div>

    <div class="guideline-box d-radius">
      <nuxt-link to="/voting-recommendation/" class="no-underline">
        <b-card
          title="View IIAS voting recommendations"
          img-left
          class="m-0"
        >
        </b-card>
      </nuxt-link>
    </div>
  </div>
</template>

<script>
export default { name: 'Guideline' }
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.guideline-box {
  padding: 15px;
  background: $grey;
  @include font-family(inherit, 1.25em, $font-color-1, bold, 1);
  .card {
    border: 0;
    border-radius: 12px;
    overflow: hidden;
    img {
      min-width: 140px;
    }
    .card-body {
      width: 100%;
      padding: 0.8rem 15px;
      h4 {
        @include font-family(inherit, 1.1em, $font-color-1, 600, 1.1);
      }
      p {
        @include font-family(inherit, 0.7125em, $font-color-1, normal, 1.45);
      }
    }
  }
}
</style>
