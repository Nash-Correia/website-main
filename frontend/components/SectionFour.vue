<template>
  <div class="section-slider">
    <b-carousel
      id="carousel-1"
      v-model="slide"
      :interval="4000"
      :indicators="true"
    >
      <!-- slider 1 -->
      <b-carousel-slide>
        <template v-slot:img>
          <div class="app-sectionfour">
            <b-row>
              <b-col md="12" lg="6">
                <h2 class="app-title">Changing Corporate India</h2>
                <p>
                  Since inception, IiAS has been at the forefront of driving the
                  corporate governance agenda in the Indian capital markets. Our
                  independent research has helped shaped the engagement
                  framework between companies and their stakeholders.
                </p>
                <div class="btn-links d-flex">
                  <b-button
                    variant="primary brbr-0 d-flex mt-4 align-items-center justify-content-center"
                    class="product-link"
                  >
                    <a href="#products">Explore our Products</a>
                    <b-icon-chevron-right class="ml-2" font-scale="0.7" />
                  </b-button>
                  <b-button
                    variant="brbr-0 d-flex mt-4 align-items-center justify-content-center"
                    class="about-link"
                  >
                    <a href="/about"> About us</a>
                    <b-icon-chevron-right class="ml-2" font-scale="0.7" />
                  </b-button>
                </div>
              </b-col>
              <b-col class="" lg="6">
                <figure>
                  <b-img
                    src="~assets/images/img-home-2.jpg"
                    fluid
                    alt="Responsive image"
                  ></b-img>
                </figure>
              </b-col>
            </b-row>
          </div>
        </template>
      </b-carousel-slide>
      <b-carousel-slide>
        <template v-slot:img>
          <!-- <div class="app-sectionfour">
            <b-row>
              <b-col md="12" lg="6">
                <h2 class="app-title">Changing Corporate India</h2>
                <p>
                  Since inception, IiAS has been at the forefront of driving the
                  corporate governance agenda in the Indian capital markets. Our
                  independent research has helped shaped the engagement
                  framework between companies and their stakeholders.
                </p>
                <div class="btn-links d-flex">
                  <b-button
                    variant="primary brbr-0 d-flex mt-4 align-items-center justify-content-center"
                    class="product-link"
                  >
                    <a href="#products">Explore our Products</a>
                    <b-icon-chevron-right class="ml-2" font-scale="0.7" />
                  </b-button>
                  <b-button
                    variant="brbr-0 d-flex mt-4 align-items-center justify-content-center"
                    class="about-link"
                  >
                    <a href="/about"> About us</a>
                    <b-icon-chevron-right class="ml-2" font-scale="0.7" />
                  </b-button>
                </div>
              </b-col>
              <b-col class="d-lg-block d-none" lg="6">
                <figure>
                  <b-img
                    src="~assets/images/img-home-2.jpg"
                    fluid
                    alt="Responsive image"
                  ></b-img>
                </figure>
              </b-col>
            </b-row>
          </div> -->
          <SectionSix />
        </template>
      </b-carousel-slide>
    </b-carousel>
  </div>
</template>

<script>
import SectionSix from '~/components/SectionSix'
export default {
  components: { SectionSix },
  name: 'SectionFour',
  data() {
    return {
      slide: 0,
      sliding: null,
    }
  },
  methods: {
    onSlideStart(slide) {
      this.sliding = true
    },
    onSlideEnd(slide) {
      this.sliding = false
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.app-sectionfour {
  .btn {
    height: 54px;
    padding: 0px 40px;
    font-weight: bold;
    border-radius: 18px 18px 0 18px;
    margin-top: 44px !important;
    svg {
      color: #fff;
    }
    @media (max-width: 767.98px) {
      margin-right: auto !important;
      margin-top: 10px !important;
    }
  }
  @media (max-width: 767.98px) {
    .row {
      flex-direction: column-reverse;
      figure {
        margin-bottom: 40px;
        &:after,
        &:before {
          display: none;
        }
      }
    }
  }
  .app-title {
    font-size: 70px;
    margin-bottom: 35px;
    line-height: 80px;
    padding-left: 5px;
    @media (max-width: 767.98px) {
      font-size: 25px;
      margin-bottom: 20px;
      line-height: 25px;
    }
  }
  figure {
    width: fit-content;
    margin-left: auto;
    position: relative;
    &:before {
      content: '';
      width: 107px;
      height: 107px;
      background-color: #e0e3ea;
      position: absolute;
      top: 100%;
      right: 62px;
      margin-top: -44px;
      border-top-left-radius: 50px;
    }
    &:after {
      content: '';
      width: 62px;
      height: 63px;
      background-color: #41979b;
      position: absolute;
      top: 100%;
      right: 0;
      border-bottom-right-radius: 50px;
    }
    img {
      margin-left: auto;
    }
  }
  p {
    line-height: 1.5;
    padding-left: 5px;
  }
  a {
    color: #fff;
    &:hover {
      color: #fff;
      text-decoration: none;
    }
  }
  .product-link {
    margin-right: 30px;
  }
  .about-link {
    background-color: #2c2c4b;
  }
}
.section-slider {
  .carousel-indicators {
    bottom: -60px;
    li {
      width: 10px;
      height: 10px;
      background-color: #d5d5d5;
      border: 0;
      border-radius: 50px;
      opacity: 1;
      &.active {
        background: $primary-color;
      }
    }
    @media (max-width: 767.98px) {
      bottom: -80px;
    }
  }
}
.btn-links {
  @media (max-width: 767.98px) {
    flex-direction: column;
    padding-top: 0px;
    .about-link {
      margin-top: 20px !important;
    }
  }
}
</style>
