<template>
  <div class="live-demo">
    <h3>
      Take a live demo of Adrian
    </h3>
    <p class="pr-5">
      Our cloud-based analytical tool, captures relevant data on shareholder
      resolutions put up by companies in general meetings
    </p>
    <a
      href="https://www.iiasadrian.com"
      target="_blank"
      class="primary brtl-0 mt-3 d-flex align-items-center justify-content-center"
      >View Demo
      <b-icon-chevron-right class="ml-2 mt-1" font-scale="0.7" />
    </a>
  </div>
</template>

<script>
export default { name: 'Livedemo' }
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.live-demo {
  width: 100%;
  padding: 1.92rem;
  object-fit: contain;
  border-radius: 16px;
  background-image: linear-gradient(146deg, #8d9aaa 3%, #626a76 86%);
  position: relative;
  overflow: hidden;
  @media (max-width: 1199.98px) {
    margin-top: 25px;
  }
  &::before {
    @include bgCircle;
    opacity: 0.1;
    right: -18%;
    top: -18%;
  }
  h3 {
    @include font-family(inherit, 1.875em, white, 600, 1.33);
  }
  p {
    @include font-family(inherit, 0.875em, white, 400, 1.29);
    margin-top: 20px;
    margin-bottom: 25px;
  }
  a {
    width: 145px;
    height: 44px;
    background: white;
    text-decoration: none;
    color: $font-color-1;
    border-radius: 0px 18px 18px 18px;
    .b-icon {
      vertical-align: middle;
    }
    &:hover {
      background-color: $primary-color;
      color: white;
    }
  }
}
</style>
