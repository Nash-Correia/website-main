<template>
  <section class="data-science">
    <div class="ds-head text-center mx-auto">
      <div class="ds-title">Data Sciences</div>
      <p class="ds-info text-center">
        We understand the importance of data in today's world. We constantly
        strive to provide our clients critical analytical insights that can help
        them make informed decisions.
      </p>
    </div>
    <div class="ds-chart">
      <div class="ds-chart-left">
        <div class="ds-chart-title">The Last Minute</div>
        <span
          >Despite having six months after the end of the fiscal year to conduct
          the AGM, companies tend to bunch up their AGMs towards the end of this
          period.</span
        ><span>
          Most companies have a March year-end. Consequently, the maximum number
          of AGMs are held in September (six months from March).</span
        >
      </div>
      <div class="ds-chart-right">
        <div class="ds-chart-box">
          <img
            src="@/assets/images/the-last-minute.png"
            alt="the-last-minute"
            class="w-full"
          />
        </div>
      </div>
    </div>
    <div class="ds-chart invert">
      <div class="ds-chart-left">
        <div class="ds-chart-title">Pay Structure</div>
        <span
          >Ideally, compensation for top executives in the company must be
          linked, to a large extent, with the company's performance.</span
        ><span>
          This implies that there must be a large component of variable pay in
          the overall remuneration structure. In India however, the quantum of
          variable pay has declined over the last few years and is much lower
          compared to global standards.</span
        >
      </div>
      <div class="ds-chart-right">
        <div class="ds-chart-box">
          <img
            src="@/assets/images/pay-structure.png"
            alt="pay-structure"
            class="w-full"
          />
        </div>
      </div>
    </div>
    <div class="ds-chart">
      <div class="ds-chart-left">
        <div class="ds-chart-title">Top Paying Industries</div>
        <span
          >Some industries tend to pay more to their executives as compared to
          others. This is because the dynamics of each business are different
          and therefore, so are the deliverables for the top executives in those
          companies.</span
        ><span>
          The chart to the right shows the top 5 industries in terms of median
          executive compensation. Clicking on a particular industry will display
          the highest paying companies within that industry.</span
        >
      </div>
      <div class="ds-chart-right">
        <div class="ds-chart-box">
          <img
            src="@/assets/images/top-paying-industries.jpeg"
            alt="top-paying-industries"
            class="w-full"
          />
        </div>
      </div>
    </div>
    <div class="ds-chart invert">
      <div class="ds-chart-left">
        <div class="ds-chart-title">CSR Spends</div>
        <span
          >IiAS believes that corporates are embracing Corporate Social
          Responsibility (CSR) enthusiastically.</span
        ><span>
          Although the spend was 26% lower than the prescribed amount, the S&P
          BSE 100 companies spent Rs.52.4 bn on CSR in FY15 up almost 75% from
          Rs.30.0 bn in FY13. And this amount is further expected to increase to
          Rs.85.0 bn in the current financial year. Even as CSR is entering
          corporate consciousness, the next two to three years will remain a
          ‘learning period’ for industry.</span
        >
      </div>
      <div class="ds-chart-right">
        <div class="ds-chart-box">
          <img
            src="@/assets/images/csr-spends.png"
            alt="csr-spends"
            class="w-full"
          />
        </div>
      </div>
    </div>
    <div class="ds-chart">
      <div class="ds-chart-left">
        <div class="ds-chart-title">Mutual Fund Voting</div>
        <span
          >SEBI has made it mandatory for mutual funds to disclose their voting
          data, along with the rationale for their voting decisions.</span
        ><span>
          Our data sciences team have collated the data to analyse the voting
          trends of all mutual funds across the S&P BSE 500 and NIFTY 500
          companies. The insights help companies to identify critical talking
          points and engage with their investors.</span
        >
        <span>
          While mutual funds generally tend to vote along with the management,
          they have raised concerns on resolutions pertaining to stock options,
          auditor appointments and related party transactions.</span
        >
      </div>
      <div class="ds-chart-right">
        <div class="ds-chart-box">
          <img
            src="@/assets/images/mutual-fund-voting.png"
            alt="mutual-fund-voting"
            class="w-full"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default { name: 'DataScience', props: ['title'] }
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.ds {
  &-head {
    max-width: 730px;
  }
  &-title {
    font-size: 52px;
    font-weight: 600;
    color: #2c2c4b;
    @media (max-width: 768px) {
      font-size: 32px;
    }
  }
  &-info {
    font-size: 24px;
    font-weight: 500;
    color: #2c2c4b;
    @media (max-width: 768px) {
      font-size: 16px;
    }
  }
  &-chart {
    border: 12px solid #f0f1f6;
    border-radius: 22px;
    margin-top: 40px;
    display: flex;
    justify-content: space-between;
    padding: 78px 64px;
    @media (max-width: 768px) {
      padding: 25px;
      flex-direction: column;
    }
    &-left {
      width: 35%;
      @media (max-width: 768px) {
        width: 100%;
      }
    }
    &-right {
      width: 65%;
      display: flex;
      justify-content: flex-end;
      min-height: 300px;
      @media (max-width: 768px) {
        width: 100%;
      }
    }
    &-title {
      font-size: 36px;
      font-weight: 600;
    }
    span {
      font-size: 18px;
      display: block;
      margin-top: 20px;
    }
    &-box {
      width: 90%;
      height: 100%;
    }
    &.invert {
      flex-direction: row-reverse;
      .ds-chart-right {
        justify-content: flex-start;
      }
      @media (max-width: 768px) {
        flex-direction: column-reverse;
      }
    }
  }
}
</style>
