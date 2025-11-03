<template>
  <footer>
    <b-container>
      <div class="top">
        <b-row>
          <b-col sm="6" md="3">
            <h3>Links</h3>
            <ul>
              <li><nuxt-link to="/about"> About IiAS</nuxt-link></li>
              <li><nuxt-link to="/about">Company Profile</nuxt-link></li>
              <li>
                <nuxt-link to="/about#directors">Board of Directors</nuxt-link>
              </li>
            </ul>
          </b-col>
          <b-col sm="6" md="3">
            <h3>Products</h3>
            <ul>
              <li>
                <nuxt-link to="/voting-advisory">Voting Advisory</nuxt-link>
              </li>
              <li>
                <a href="https://www.iiasadrian.com" target="_blank">
                  Voting Analytics
                </a>
              </li>
              <li>
                <a
                  href="https://www.iiascompayre.com/introduction"
                  target="_blank"
                >
                  Compayre
                </a>
              </li>
              <li>
                <nuxt-link to="/governance-Scorecard">
                  Governance Scorecard
                </nuxt-link>
              </li>
              <li>
                <nuxt-link to="/esg"> ESG Advisory </nuxt-link>
              </li>
            </ul>
          </b-col>
          <b-col sm="6" md="3">
            <h3>Company</h3>
            <ul>
              <li>
                <nuxt-link :to="{ path: '/privacy', hash: '#privacy' }"
                  >Privacy Policy</nuxt-link
                >
              </li>
              <li>
                <nuxt-link :to="{ path: '/privacy', hash: '#useterm' }"
                  >Terms of Use</nuxt-link
                >
              </li>
              <li>
                <nuxt-link :to="{ path: '/privacy', hash: '#disclaimer' }"
                  >Disclaimer</nuxt-link
                >
              </li>
              <li>
                <nuxt-link :to="{ path: '/privacy', hash: '#returns' }"
                  >Return and refund policy</nuxt-link
                >
              </li>
            </ul>
          </b-col>
          <b-col sm="6" md="3">
            <h3>Contact</h3>
            <ul>
              <li><a href="mailto:solutions@iias.in">solutions@iias.in</a></li>
              <li><a href="tel:022-6123-5509">022-6123-5509</a></li>
            </ul>
          </b-col>
        </b-row>
      </div>
      <div class="bottom">
        <ul>
          <li>Ⓒ 2019 IiAS. All Rights Reserved.</li>
          <li><a href="/privacy#desclaimer">Disclaimer</a></li>
          <li><a href="/privacy#useterm">Terms & Conditions</a></li>
        </ul>
      </div>
    </b-container>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  props: {},

  data: () => ({}),

  methods: {},
}
</script>
<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
footer {
  .top {
    max-width: 70%;
    margin: 0 auto;
    @media (max-width: 991.98px) {
      max-width: 100%;
      .row {
        > div {
          margin-bottom: 1rem;
        }
      }
    }

    h3 {
      @include font-family(inherit, 1em, $font-color-1, bold, 1);
      margin-bottom: 1rem;
    }
    ul {
      li {
        padding: 0.8rem 0;
        @include font-family(inherit, 1em, $font-color-1, 500, 1);
        a {
          color: #212529;
          &:hover {
            text-decoration: none;
            color: #1f6063;
          }
        }
      }
    }
  }
  .bottom {
    max-width: 80%;
    margin: 0 auto;
    margin-top: 3rem;
    padding: 2rem 0;
    @media (max-width: 767.98px) {
      padding: 1rem 0;
    }
    @media (max-width: 991.98px) {
      max-width: 100%;
      margin: 0;
    }
    ul {
      @include flex(center, space-between);
      @media (max-width: 767.98px) {
        display: block;
      }
      li {
        @include font-family(inherit, 1em, rgba($font-color-1, 0.6), 500, 1);
        a {
          color: $font-color-1;
          &:hover {
            text-decoration: none;
            color: #1f6063;
          }
        }
        @media (max-width: 767.98px) {
          padding: 0.5rem 0;
        }
      }
    }
  }
}
</style>
