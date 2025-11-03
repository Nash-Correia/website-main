<template>
  <section class="voting-advisory">
    <div class="banner">
      <img src="@/assets/images/voting-advisory-banner.png" />
    </div>
    <div class="va-title">Voting Advisory</div>
    <div class="row">
      <div class="col-lg-12 col-xl-8">
        <div class="va-info">
          <span class="mb-6"
            >IiAS is a SEBI registered research entity (Proxy advisor
            registration no. INH000000024).</span
          >
          <p>
            We currently provide voting recommendations on shareholder
            resolutions for more than 650 companies, including all SENSEX and
            NIFTY companies, BSE 200, NIFTY 200 companies, NIFTY midcap 50, F&O
            stocks and companies in which institutional shareholding is above
            30% (view full coverage list).
          </p>
        </div>
      </div>
      <div class="col-lg-12 col-xl-4">
        <a
          href="http://iias.in//downloads/IIASreports/HindustanUnileverLtd-AGM-29Jun18-F1_20180611115510.pdf"
          target="_blank"
          class="live-demolink"
        >
          <div class="live-demo">
            <h3>
              View Sample<br />
              Report
            </h3>
          </div>
        </a>
        <div class="va-links">
          <a href="#subscribe-now" class="btn btn-primary brtl-0">Subscribe</a>
          <nuxt-link to="/Contact" class="btn btn-primary brtl-0"
            >Get Quote</nuxt-link
          >
        </div>
      </div>
    </div>
    <div class="va-insites">
      <div class="va-insites-block">
        <div class="va-insites-block-title">DETAILED INSIGHTS</div>
        <div class="va-insites-block-info">
          Before finalizing the recommendations, IiAS conducts an in-depth
          analysis of all critical governance metrics. In order to maintain
          objectivty and consistency, our assessment is structured around our
          Voting Guidelines, which are published in our website for reference
          and comparability.
        </div>
      </div>
      <div class="va-insites-block">
        <div class="va-insites-block-title">STRINGENT REVIEW</div>
        <div class="va-insites-block-info">
          The reports prepared by our team of analysts are subjected to a
          thorough scrutiny by our Review and Oversight Committee (ROC). The
          ROC, which comprises of senior members of the IiAS team, is
          responsible for setting and maintaining quality standards of IiAS’
          proxy reports. For more details on the functioning of the ROC, please
          refer to the uploaded policy document.
        </div>
      </div>
      <div class="va-insites-block">
        <div class="va-insites-block-title">LOCAL CONSTRUCT</div>
        <div class="va-insites-block-info">
          Our analytical team is well versed with the nuances of local market
          laws and regulations. In addition, the team is encouraged to delve
          into the historical background of the company and its senior
          management in order to apply their bounded judgement before taking a
          final voting call.
        </div>
      </div>
      <div class="va-insites-block">
        <div class="va-insites-block-title">INDEPENDENT ANALYSIS</div>
        <div class="va-insites-block-info">
          IiAS is fiercely independent. We do not provide consulting services to
          the companies we cover. None of the members of our executive team hold
          directorships in any other listed company. This guards us against any
          potential conflicts of interest and ensures objectivity and
          independence of our analysis.
        </div>
      </div>
    </div>
  </section>
</template>

<script></script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.banner img {
  width: 100%;
}
.va {
  &-title {
    font-size: 52px;
    margin: 60px 0px;
    font-weight: 600;
    color: #2c2c4b;
    @media (max-width: 768px) {
      font-size: 32px;
      margin: 30px 0px;
    }
  }
  &-info {
    font-size: 18px;
    padding-right: 30px;
    p {
      margin-top: 20px;
    }
  }
  &-links {
    display: flex;
    justify-content: space-between;
    margin-top: 32px;
    a {
      border-radius: 18px;
      height: 44px;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 168px;
    }
  }
  &-insites {
    padding-top: 10px;
    max-width: 628px;
    margin: auto;
    &-block {
      margin-top: 40px;
      &-title {
        font-size: 24px;
        font-weight: 600;
        margin-bottom: 10px;
      }
      &-info {
        font-size: 18px;
      }
    }
  }
}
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
    top: -50%;
  }
  h3 {
    @include font-family(inherit, 1.875em, white, 600, 1.33);
  }
}
.live-demolink:hover {
  text-decoration: none;
  h3 {
    color: #fff;
  }
}
</style>
