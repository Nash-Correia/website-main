<template>
  <div class="app-sectionsix">
    <b-row>
      <b-col md="12" lg="6">
        <h2 class="app-title">Empowering Indian Corporate Governance</h2>
        <p>
          Institutional Investor Advisory Services India Limited (IiAS) is an
          advisory firm, dedicated to providing participants in the Indian
          market with independent opinions, research and data on corporate
          governance issues as well as voting recommendations on shareholder
          resolutions.
        </p>
        <div class="btn-links">
          <b-button
            variant="primary d-flex mt-4 align-items-center justify-content-center"
            class="about-link"
          >
            <a href="/about"> About us</a>
            <b-icon-chevron-right class="ml-2 mt-1" font-scale="0.7" />
          </b-button>
        </div>
      </b-col>
      <b-col class="" lg="6">
        <figure>
          <b-img
            src="~assets/images/img-home-3.jpg"
            fluid
            alt="Responsive image"
          ></b-img>
        </figure>
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default { name: 'SectionSix' }
</script>

<style lang="scss">
.app-sectionsix {
  .app-title {
    font-size: 63px;
    margin-bottom: 35px;
    line-height: 80px;
    padding-left: 5px;
    @media (max-width: 767.98px) {
      font-size: 25px;
      margin-bottom: 20px;
      line-height: 25px;
    }
  }
  p {
    padding-left: 5px;
  }
  .btn-links {
    padding-top: 1px;
    padding-left: 5px;
    @media (max-width: 767.98px) {
      align-items: flex-start;
      padding-top: 0px;
    }
  }
  .btn {
    width: 190px;
    height: 54px;
    font-weight: bold;
    border-radius: 18px 18px 0 18px;
    margin-top: 44px !important;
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
      left: 0;
      margin-top: -60px;
    }
    &:after {
      content: '';
      width: 62px;
      height: 63px;
      background-color: #41979b;
      position: absolute;
      top: 100%;
      left: 75px;
      border-bottom-right-radius: 50px;
    }
    img {
      margin-left: auto;
      width: 355px;
    }
  }
  .seperator {
    margin: 0 auto;
    margin-top: 5rem;
    @media (max-width: 1199.98px) {
      margin-top: 5rem;
    }
  }
  .about-link a {
    color: #fff;
    text-decoration: none;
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
}
</style>
