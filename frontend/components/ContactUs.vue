<template>
  <div class="app-contact">
    <h2 class="app-title text-center">Contact Us</h2>
    <b-row class="align-items-center">
      <b-col cols="12" lg="5">
        <b-card>
          <iframe
            title="map"
            marginheight="0"
            marginwidth="0"
            scrolling="no"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.108149443158!2d72.82298161500081!3d19.014955487122993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c36149dc43%3A0x10537a1a1a6acc8b!2sInstitutional%20Investor%20Advisory%20Services%20India%20Limited!5e0!3m2!1sen!2sus!4v1592482709262!5m2!1sen!2sus"
            width="100%"
            height="228px"
            frameborder="0"
          />
          <b-list-group>
            <b-list-group-item>
              <strong>Address</strong> Ground Floor, DGP House 88-C, Old
              Prabhadevi Road, Mumbai - 400 025
            </b-list-group-item>
            <b-list-group-item>
              <b-row>
                <b-col col md="6">
                  <strong>Email</strong>solutions@iias.in
                </b-col>
                <b-col col md="6">
                  <strong>Phone</strong>
                  022-6123-5509
                </b-col>
              </b-row>
            </b-list-group-item>
          </b-list-group>
        </b-card>
      </b-col>
      <b-col cols="12" lg="7">
        <div class="form-wrap">
          <p>Reach out to us. We're here to assist you.</p>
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
                placeholder="Email ID"
              ></b-form-input>
            </b-form-group>

            <b-form-group id="input-group-3" label-for="input-3">
              <b-textarea
                required
                v-model="form.message"
                placeholder="Message"
              />
            </b-form-group>

            <b-button
              type="submit"
              variant="primary d-block m-auto"
              :disabled="formDisabled"
              >Send</b-button
            >
          </b-form>
          <div v-else>
            We have received your message, we will get back to you shortly on
            provided email.
          </div>
        </div>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import { isValidEmail } from '~/libs/utils/validations.js'
import { contact } from '~/services/contactEnquiries.js'
const initialForm = {
  email: '',
  name: '',
  message: '',
}

export default {
  name: 'ContactUs',
  props: {},

  data() {
    return {
      form: initialForm,
      show: true,
    }
  },

  computed: {
    isValidEmail() {
      return isValidEmail(this.form.email)
    },
    formDisabled() {
      return !this.isValidEmail || !this.form.name || !this.form.message
    },
  },

  methods: {
    async onSubmit(evt) {
      evt.preventDefault()
      const response = await contact(this.form)
      this.show = false
      this.resetForm()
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
