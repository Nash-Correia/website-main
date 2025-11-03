<template>
  <main class="page-media">
    <!-- SECTION 1 -->
    <section class="section-1 text-center">
      <b-container>
        <h2 class="app-title text-center">Data Sciences</h2>
        <p>
          We understand the importance of data in today's world. We constantly
          strive to provide our clients critical analytical insights that can
          help them make informed decisions.
        </p>
      </b-container>
    </section>

    <!-- SECTION-2 -->
    <section class="section-2">
      <b-container>
        <b-card class="img-right">
          <figure>
            <img
              src="@/assets/images/img-media-section.png"
              class="fluid"
              alt="img"
            />
          </figure>
          <article class="pr-4">
            <b-card-title>The Last Minute</b-card-title>
            <b-card-text>
              Despite having six months after the end of the fiscal year to
              conduct the AGM, companies tend to bunch up their AGMs towards the
              end of this period.<br /><br />
              Most companies have a March year-end. Consequently, the maximum
              number of AGMs are held in September (six months from March).
            </b-card-text>
          </article>
        </b-card>
        <b-card class="img-left">
          <figure>
            <img
              src="@/assets/images/img-media-section.png"
              class="fluid"
              alt="img"
            />
          </figure>
          <article class="pl-4">
            <b-card-title>The Last Minute</b-card-title>
            <b-card-text>
              Despite having six months after the end of the fiscal year to
              conduct the AGM, companies tend to bunch up their AGMs towards the
              end of this period.<br /><br />
              Most companies have a March year-end. Consequently, the maximum
              number of AGMs are held in September (six months from March).
            </b-card-text>
          </article>
        </b-card>
        <b-card class="img-right">
          <figure>
            <img
              src="@/assets/images/img-media-section.png"
              class="fluid"
              alt="img"
            />
          </figure>
          <article class="pr-4">
            <b-card-title>The Last Minute</b-card-title>
            <b-card-text>
              Despite having six months after the end of the fiscal year to
              conduct the AGM, companies tend to bunch up their AGMs towards the
              end of this period.<br /><br />
              Most companies have a March year-end. Consequently, the maximum
              number of AGMs are held in September (six months from March).
            </b-card-text>
          </article>
        </b-card>
        <b-card class="img-left">
          <figure>
            <img
              src="@/assets/images/img-media-section.png"
              class="fluid"
              alt="img"
            />
          </figure>
          <article class="pl-4">
            <b-card-title>The Last Minute</b-card-title>
            <b-card-text>
              Despite having six months after the end of the fiscal year to
              conduct the AGM, companies tend to bunch up their AGMs towards the
              end of this period.<br /><br />
              Most companies have a March year-end. Consequently, the maximum
              number of AGMs are held in September (six months from March).
            </b-card-text>
          </article>
        </b-card>
        <b-card class="img-right">
          <figure>
            <img
              src="@/assets/images/img-media-section.png"
              class="fluid"
              alt="img"
            />
          </figure>
          <article class="pr-4">
            <b-card-title>The Last Minute</b-card-title>
            <b-card-text>
              Despite having six months after the end of the fiscal year to
              conduct the AGM, companies tend to bunch up their AGMs towards the
              end of this period.<br /><br />
              Most companies have a March year-end. Consequently, the maximum
              number of AGMs are held in September (six months from March).
            </b-card-text>
          </article>
        </b-card>
        <b-card class="img-left">
          <figure>
            <img
              src="@/assets/images/img-media-section.png"
              class="fluid"
              alt="img"
            />
          </figure>
          <article class="pl-4">
            <b-card-title>The Last Minute</b-card-title>
            <b-card-text>
              Despite having six months after the end of the fiscal year to
              conduct the AGM, companies tend to bunch up their AGMs towards the
              end of this period.<br /><br />
              Most companies have a March year-end. Consequently, the maximum
              number of AGMs are held in September (six months from March).
            </b-card-text>
          </article>
        </b-card>
      </b-container>
    </section>
  </main>
</template>

<script>
export default {
  layout: 'custome',
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.page-media {
  .section-1 {
    .container {
      p {
        @include font-family($body-font-family, 1.5em, $font-color-1, 500, 1.5);
      }
    }
  }
  .section-2 {
    .card {
      border: 5px solid $grey;
      border-radius: 22px;
      margin-bottom: 4rem;
      padding: 4rem 3rem 2rem 3rem;
      .card-body {
        @include flex(normal, normal);
        @media (max-width: 991.98px) {
          display: block;
        }
        img {
          display: block;
          max-width: 100%;
        }
        .card-title {
          @include font-family(
            $body-font-family,
            2.25em,
            $font-color-1,
            700,
            1.5
          );
        }
        .card-text {
          @include font-family(
            $body-font-family,
            1.125em,
            $font-color-1,
            400,
            1.5
          );
        }
      }
      &.img-right {
        .card-body {
          flex-direction: row-reverse;
        }
      }
    }
  }
}
</style>
