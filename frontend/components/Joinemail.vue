<template>
  <section class="app-joinemail">
    <div class="box" id="subscribe-now">
      <h2 class="app-title">{{ title }}</h2>
      <div v-show="isSubmitted" class="input-group">
        <label>{{ submitMessage }}</label>
      </div>
      <b-input-group v-show="!isSubmitted">
        <label>Email</label>
        <b-form-input class="brtr-0 brbr-0" type="text" v-model="emailInput" />
        <b-input-group-append>
          <b-button
            variant="outline-secondary"
            @click="onSubscribe"
            :disabled="!isValidEmail"
            >Subscribe Now</b-button
          >
        </b-input-group-append>
      </b-input-group>
    </div>
  </section>
</template>

<script>
import { isValidEmail } from '~/libs/utils/validations.js'
import { subscribe } from '~/services/emailSubscriptions.js'
export default {
  name: 'Joinemail',
  props: ['title'],
  data() {
    return {
      emailInput: '',
      isSubmitted: false,
      submitMessage: null,
    }
  },

  computed: {
    isValidEmail() {
      return isValidEmail(this.emailInput)
    },
  },

  methods: {
    async onSubscribe() {
      const data = {
        email: this.emailInput,
        submittedPage: this.$route.path,
      }
      const response = await subscribe(data)
      this.submitMessage = response.data.message
      this.isSubmitted = true
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.app-joinemail {
  margin: 6rem 0;
  &::after {
    content: '';
    width: 100%;
    height: 277px;
    display: block;
    background: $primary-color;
    position: relative;
    z-index: 1;
    margin-top: -4rem;
    @media (max-width: 991.98px) {
      height: 100px;
    }
  }
  .box {
    overflow: hidden;
    max-width: 866px;
    padding: 25px;
    margin: 0 auto;
    position: relative;
    z-index: 2;
    @media (max-width: 991.98px) {
      max-width: 96%;
    }
    .app-title {
      font-size: 2em;
      max-width: 355px;
      line-height: 1.3;
      @media (max-width: 991.98px) {
        font-size: 1.5em;
        padding: 0 1rem;
        margin-bottom: 0.5rem;
      }
    }
    .input-group {
      border-radius: 10px;
      padding: 3rem;
      box-shadow: 0px 0px 20px 0 rgba(32, 60, 64, 0.1);
      background-color: #fbfbfd;
      align-items: center;
      @include placeholder {
        @include font-family(inherit, 1em, $font-color-1, 400, 1);
      }
      @media (max-width: 767.98px) {
        padding: 1rem;
      }
      label {
        margin-right: 2rem;
        font-weight: bold;
      }
      .form-control {
        border: 0;
        height: 40px;
        margin-right: 2rem;
        border-radius: 10px !important;
        @media (max-width: 991.98px) {
          margin-right: 0.5rem;
        }
      }
      .btn {
        width: 168px;
        height: 40px;
        border-radius: 8px;
        background-color: #00acb1;
        @include font-family(inherit, 1.1875em, white, bold, 1);
        @media (max-width: 991.98px) {
          font-size: 1em;
        }
      }
    }
  }
}
</style>
