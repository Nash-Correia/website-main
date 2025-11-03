<template>
  <div class="app-contact">
    <b-row class="align-items-center">
      <b-col cols="12" lg="5">
        <b-card>
          <img src="@/assets/images/report-preview.png" alt="report-preview" />
        </b-card>
      </b-col>
      <b-col cols="12" lg="7">
        <div class="form-wrap">
          <p>Download An everyday guide to ESG</p>
          <b-form @submit="onSubmit" v-if="show">
            <b-form-group id="input-group-1" label-for="input-1">
              <b-form-input
                id="input-1"
                v-model="form.name"
                required
                placeholder="Full Name "
              ></b-form-input>
            </b-form-group>

            <b-form-group id="input-group-2" label-for="input-2">
              <b-form-input
                id="input-2"
                v-model="form.email"
                type="email"
                required
                placeholder="Official Email ID"
              ></b-form-input>
            </b-form-group>

            <b-form-group id="input-group-3" label-for="input-3">
              <b-form-input
                id="input-3"
                v-model="form.mobile"
                type="number"
                required
                placeholder="Mobile number"
              ></b-form-input>
            </b-form-group>

            <b-button
              type="submit"
              variant="primary d-block m-auto"
              :disabled="formDisabled"
              >Download</b-button
            >
          </b-form>
          <div v-else>
            Report downloaded.
          </div>
        </div>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import { isValidEmail, isValidMobile } from '~/libs/utils/validations.js'
import { submitInfo } from '~/services/downloadReports.js'
const initialForm = {
  email: '',
  name: '',
  mobile: '',
}

export default {
  name: 'ContactUs',
  props: {},

  data() {
    return {
      form: initialForm,
      show: true,
      fileUrl:
        'https://iias-cms.s3.ap-south-1.amazonaws.com/F1_ESG_Glossary_March2021_Hi_Res_ac4604fc24.pdf',
    }
  },

  computed: {
    isValidEmail() {
      return isValidEmail(this.form.email)
    },
    isValidMobile() {
      return isValidMobile(this.form.mobile)
    },
    formDisabled() {
      return !this.isValidEmail || !this.form.name || !this.isValidMobile
    },
  },

  methods: {
    async onSubmit(evt) {
      evt.preventDefault()
      this.form.mobile = parseInt(this.form.mobile)
      const response = await submitInfo(this.form)
      this.show = false
      this.resetForm()
      window.open(this.fileUrl)
    },
    resetForm() {
      this.form = initialForm
    },
  },
}
</script>
<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.app-contact {
  padding: 5rem;
  .app-title {
    margin-bottom: 63px;
    @media (max-width: 991.98px) {
      margin-bottom: 0.5rem;
    }
  }
  .card {
    border-radius: 22px;
    box-shadow: 10px 20px 50px 0 rgba(32, 60, 64, 0.1);
    background-color: #ffffff;
    border: 0;
    @media (max-width: 767.98px) {
      border-radius: 15px;
    }

    .card-body {
      padding: 1rem;
      .list-group {
        border: 0;
        .list-group-item {
          padding: 1.5rem 0;
          border-left: 0;
          border-right: 0;
          strong {
            display: block;
            color: $primary-color;
          }
          &:last-child {
            border: 0;
          }
        }
      }
    }
  }

  // FORM WRAPP
  .form-wrap {
    padding: 0 3rem 0 5rem;
    @media (max-width: 991.98px) {
      padding: 2rem 0;
    }
    p {
      margin-bottom: 5rem;
      @include font-family($body-font-family, 1.5em, #1a243a, 600, 1);
    }
    .form-group {
      margin-bottom: 2.5rem;
      @include placeholder {
        @include font-family(
          $body-font-family,
          1.5em,
          rgba(#1a243a, 0.6),
          400,
          1
        );
      }
      .form-control {
        box-shadow: none;
        outline: none;
        height: 45px;
        background: transparent;
        border-radius: 0;
        border: 0;
        padding: 0;
        border-bottom: 2px solid rgba(0, 0, 0, 0.125);
        resize: none;
      }
    }
    .btn {
      width: 151px;
      height: 54px;
      border-radius: 20px 20px 0px 20px;
      font-weight: 600;
    }
  }
}
</style>
