<template>
  <section class="app-subscribe">
    <b-container>
      <div class="box">
        <h2 class="app-title text-center">Subscribe. Never miss an update.</h2>
        <div class="d-flex justify-center subs-btn">
          <div
            v-show="isSubmitted"
            class="success-message font-xl text-center self-center text-white leading-snug rounded py-3 px-20 mr-8"
          >
            {{ submitMessage }}
          </div>
          <b-input-group v-show="!isSubmitted">
            <b-form-input
              class="brtr-0 brbr-0"
              type="text"
              placeholder="Enter your email ID"
              v-model="emailInput"
            />
            <b-input-group-append>
              <b-button
                variant="outline-secondary"
                @click="onSubscribe"
                :disabled="!isValidEmail"
                >Subscribe</b-button
              >
            </b-input-group-append>
          </b-input-group>
          <b-button
            variant="brbr-0 d-flex align-items-center justify-content-center"
            class="about-link"
            @click="$emit('focus-contact-us')"
          >
            Contact Us
          </b-button>
        </div>
      </div>
    </b-container>
  </section>
</template>

<script>
import { isValidEmail } from '~/libs/utils/validations.js'
import { subscribe } from '~/services/emailSubscriptions.js'
export default {
  name: 'Subscribe',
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
.app-subscribe {
  margin-bottom: 6rem;
  .box {
    padding: 6rem 2rem;
    border-radius: 40px;
    background: $primary-color;
    position: relative;
    overflow: hidden;
    @media (max-width: 767.98px) {
      padding: 2rem 1rem;
      border-radius: 15px;
    }
    &:before {
      content: ' ';
      position: absolute;
      left: -10%;
      top: -40%;
      opacity: 0.1;
      width: 400px;
      height: 400px;
      border-radius: 100%;
      border: 70px solid white;
    }
    .app-title {
      color: white;
      font-size: 2.5em;
      @media (max-width: 767.98px) {
        font-size: 1.2em;
      }
    }
    .input-group {
      box-shadow: 10px 20px 50px 0 rgba($font-color-1, 0.1);
      max-width: 600px;
      margin-right: 20px;
      @include placeholder {
        @include font-family(inherit, 1em, $font-color-1, 500, 1);
      }
      @media (max-width: 767.98px) {
        margin-right: 0px;
        margin-bottom: 20px;
      }
      .form-control {
        height: 54px;
        background-color: #ffffff;
        border: 0;
        border-radius: 20px 20px 0px 20px;
        padding: 0.5rem 2rem;
      }
      .btn {
        width: 126px;
        height: 54px;
        background-color: #2c2c4b;
        @include font-family(inherit, 1.1875em, white, bold, 1);
        border-radius: 0px 20px 20px 0px;
      }
    }
  }
  .success-message {
    background-color: #2c2c4b;
  }
  .about-link {
    background-color: #fff;
    height: 54px;
    padding: 0px 40px;
    font-weight: bold;
    border-radius: 0 18px 18px 18px;
    a {
      text-decoration: none;
      color: #000;
    }
  }
  .subs-btn {
    @media (max-width: 767.98px) {
      flex-direction: column;
      align-items: center;
      input {
        width: 100%;
        border-radius: 20px !important;
        margin-bottom: 20px;
      }
      .input-group-append {
        width: 200px;
        margin: auto;
        .btn {
          width: 100%;
        }
      }
      .about-link {
        float: right;
      }
      .btn {
        border-radius: 20px !important;
      }
    }
  }
}
</style>
