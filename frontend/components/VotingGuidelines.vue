<template>
  <section class="voting-advisory">
    <div class="banner">
      <img src="@/assets/images/score-banner.png" />
    </div>
    <div class="govscore-wrapper">
      <div class="va-title">IiAS Voting Guidelines</div>
      <div class="row">
        <div class="col-lg-12 col-xl-9">
          <div class="va-info">
            <span class="mb-6"
              >IiAS is a SEBI registered entity (Proxy advisor registration no.
              INH000000024).</span
            >
            <p>
              IiAS' recommendations are guided by the IiAS Voting Guidelines.
              This policy publication lists the various agenda items on which
              shareholders are asked to vote, the relevant regulations, the
              disclosures that IiAS will review, and how IiAS will typically
              recommend voting on these. The voting policy also factors in data
              from ADRIAN (www.iiasadrian.com), IiAS’ proprietary tool that
              captures how shareholders vote and their voting rationale. The
              policy is updated for regulatory changes. It is scrutinized
              periodically and IiAS occasionally seeks market feedback through
              its ‘Request for comments.’ While market participants can provide
              comments by writing to IiAS, IiAS also meets with companies,
              investors and other market intermediaries to obtain feedback.​The
              list below provides a summary view of the IiAS Voting Guidelines.
              For the detailed version, please click on the report cover.
            </p>
          </div>
          <div
            class="mx-auto iias-block bg"
            style="width: 450px; padding: 8px;"
          >
            <a
              href="/RegulatorySnapshots_26May2025.pdf"
              target="_blank"
              class="mt-0 iias-block-btn"
              style="font-size: 20px;"
              >IiAS stance vis-à-vis legal requirements</a
            >
          </div>
          <div class="iias-block">
            <p>Supported by</p>
            <div class="d-flex justify-content-around align-items-center">
              <div class="iias-block-img">
                <img src="@/assets/images/edel-logo.png" />
              </div>
              <div class="iias-block-img">
                <img src="@/assets/images/cdsl-logo.png" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-12 col-xl-3">
          <div class="iias-block bg">
            <div class="iias-block-img">
              <img src="@/assets/images/voting-guidlines-cover.png" />
            </div>
            <a
              :href="getCmsFileURL(votingGuidelines)"
              target="_blank"
              class="iias-block-btn"
              >Download</a
            >
            <a
              href="/F1.0_Revised_ESOP_Guidelines.pdf"
              target="_blank"
              class="iias-block-btn"
              >Revised ESOPs Voting Guidelines Effective 01 December 2024</a
            >
            <a
              href="https://iias-cms.s3.ap-south-1.amazonaws.com/v2_Voting_Guidelines_Consultation_Paper_2025_26_22_Jan2025_5d25e3828c.pdf"
              target="_blank"
              class="iias-block-btn"
              >Voting Guidelines Consultation Paper
            </a>
            <a
              href="/v4.0_IiAS_ESOP_Consultation_Paper_2024.pdf"
              target="_blank"
              class="iias-block-btn"
              >ESOP Consultation paper 2024</a
            >
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import votingGuidelines from '@/gql/queries/votingGuidelines.gql'
import { CMS_URL } from '@/libs/constants.js'

export default {
  apollo: {
    votingGuidelines: {
      prefetch: true,
      query: votingGuidelines,
      update: data => {
        return data.votingGuideline.votingGuidelines.url
      },
      error(error) {
        console.log(JSON.stringify(error.message))
      },
    },
  },

  data: () => ({
    votingGuidelines: null,
  }),

  methods: {
    getCmsFileURL(path) {
      if (!path) return
      if (path.includes('amazonaws.com')) {
        return path
      }
      path = path.replace('/', '') // remove trailing slash as API URL already has it
      return `${CMS_URL}${path}`
    },
  },
}
</script>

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
}
.govscore-wrapper {
  margin: auto;
  max-width: 1024px;
}
.iias-block {
  border-radius: 10px;
  padding: 15px;
  &-img img {
    width: 100%;
  }
  &.bg {
    background-color: #f0f1f6;
  }
  &-btn {
    margin-top: 15px;
    width: 100%;
    display: block;
    padding: 10px;
    text-align: center;
    background-color: #fff;
    border-radius: 12px;
    cursor: pointer;
  }
  p {
    font-size: 18px;
    text-align: center;
  }
}
</style>
