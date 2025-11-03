<template>
  <div :class="'search-box d-radius'">
    <b-input-group>
      <b-form-input
        class="brtr-0 brbr-0"
        type="text"
        :placeholder="placeholder"
        v-model="searchInput"
      />
      <b-input-group-append>
        <b-button
          variant="outline-secondary"
          @click="$emit('input', searchInput)"
          >Search</b-button
        >
      </b-input-group-append>
    </b-input-group>
  </div>
</template>

<script>
export default {
  name: 'Search',
  props: ['placeholder', 'value'],
  data() {
    return {
      searchInput: '',
    }
  },
  mounted() {
    this.searchInput = this.$props.value
  },
  watch: {
    '$props.value'(val) {
      this.searchInput = val
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.search-box {
  padding: 12px 12px 13px 12px;
  background: $grey;
  margin-bottom: 25px;
  @media (max-width: 1199.98px) {
    margin-top: 25px;
  }
  .input-group {
    box-shadow: 10px 20px 50px 0 rgba($font-color-1, 0.1);
    @include placeholder {
      @include font-family(inherit, 1.2em, rgba($font-color-1, 0.6), 500, 1.2);
    }
    .form-control {
      height: 49px;
      background-color: #ffffff;
      border: 0;
      border-radius: 12px;
      padding: 19px 15px;
    }
    .btn {
      width: 76px;
      height: 49px;
      background-color: #2c2c4b;
      @include font-family(inherit, 1.1875em, white, bold, 1);
      border-radius: 0px 12px 12px 0 !important;
      border: 0;
      &:hover {
        background: $primary-color;
      }
    }
  }
}
</style>
