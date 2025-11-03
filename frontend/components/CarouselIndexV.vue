<template>
  <div class="app-carousel-v">
    <h3 class="app-carousel-title">Follow us for regular updates</h3>
    <b-button
      variant="primary brbr-0 d-flex align-items-center justify-content-center"
      class="twitter-link"
    >
      <a href="https://twitter.com/IiASAdvisory" target="_blank"
        ><font-awesome-icon :icon="['fab', 'twitter']" class="mr-2" />Follow
        @IiASAdvisory</a
      >
    </b-button>
    <client-only>
      <div>
        <TwiiterTimeline
          style="max-width: 480px;max-height: 460px;overflow-y: scroll;"
          id="iiasadvisory"
          sourceType="profile"
        />
      </div>
    </client-only>
    <!-- <b-carousel
        id="carousel-fade"
        style="text-shadow: 0px 0px 2px #000;"
        fade
        indicators
        img-width="172"
        img-height="124"
      >
        <b-carousel-slide img-blank>
          <article>
            <h3>
              <span></span>
              <strong>IiAS</strong>@IiASAdvisory 01
            </h3>
            <p>
              Whatever the motivation, its good to see dividends getting paid.
              Its something that our Dividend and Buy-back Study 2020 points to.
              Read it here: https://bit.ly/2xs8ASo
            </p>
          </article>
          <b-card
            img-src="https://picsum.photos/172/124/?image=12"
            img-alt="Card image"
            img-left
            title="It Was A Dividend Double Dhamaka By India Inc. Before The Virus"
          >
            <b-card-text>
              things looked pretty good for several shareholders of Nifty 50
            </b-card-text>
          </b-card>
        </b-carousel-slide>
        <b-carousel-slide img-blank>
          <article>
            <h3>
              <span></span>
              <strong>IiAS</strong>@IiASAdvisory 02
            </h3>
            <p>
              Whatever the motivation, its good to see dividends getting paid.
              Its something that our Dividend and Buy-back Study 2020 points to.
              Read it here: https://bit.ly/2xs8ASo
            </p>
          </article>
          <b-card
            img-src="https://picsum.photos/172/124/?image=13"
            img-alt="Card image"
            img-left
            title="It Was A Dividend Double DhamakaBy India Inc. Before The Virus"
          >
            <b-card-text>
              things looked pretty good for several shareholders of Nifty 50
            </b-card-text>
          </b-card>
        </b-carousel-slide>
        <b-carousel-slide img-blank>
          <article>
            <h3>
              <span></span>
              <strong>IiAS</strong>@IiASAdvisory 03
            </h3>
            <p>
              Whatever the motivation, its good to see dividends getting paid.
              Its something that our Dividend and Buy-back Study 2020 points to.
              Read it here: https://bit.ly/2xs8ASo
            </p>
          </article>
          <b-card
            img-src="https://picsum.photos/172/124/?image=14"
            img-alt="Card image"
            img-left
            title="It Was A Dividend Double Dhamaka By India Inc. Before The Virus"
          >
            <b-card-text>
              things looked pretty good for several shareholders of Nifty 50
            </b-card-text>
          </b-card>
        </b-carousel-slide>
      </b-carousel> -->
    <!-- </div> -->
  </div>
</template>

<script>
import { Timeline } from 'vue-tweet-embed'

export default {
  name: 'CarouselV',
  components: {
    TwiiterTimeline: Timeline,
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.app-carousel-v {
  .img-fluid {
    display: none !important;
  }
  .carousel-wrap {
    position: relative;
    z-index: 1;
    &:before,
    &:after {
      content: '';
      width: 96%;
      height: 96%;
      position: absolute;
      right: 0;
      left: 0;
      top: 2.5rem;
      margin: 0 auto;
      box-shadow: 10px 20px 50px 0 rgba(32, 60, 64, 0.1);
      background-color: #ffffff;
      border-radius: 22px;
      margin-bottom: -2rem;
      z-index: 0;
    }
    &:after {
      top: 5rem;
      width: 92%;
      height: 92%;
      margin-bottom: -3rem;
      z-index: -1;
    }
  }
  .app-carousel-title {
    @include font-family($body-font-family, 1.8125em, $font-color-1, 600, 1.4);
    margin-bottom: 16px;
    @media (max-width: 767.98px) {
      margin-top: 50px;
    }
  }
  .carousel-fade {
    border-radius: 22px;
    box-shadow: 10px 20px 50px 0 rgba(32, 60, 64, 0.1);
    background-color: #ffffff;
    .carousel-caption {
      text-align: left;
      padding: 0;
      @include position(static, auto, auto, auto, auto);
      @media (max-width: 767.98px) {
        padding: 0;
      }
      article {
        padding: 1.5rem 3rem 0rem 3rem;
        @media (max-width: 767.98px) {
          padding: 1rem;
        }
        h3 {
          @include flex(center, normal);
          @include font-family(
            $body-font-family,
            1.5em,
            $font-color-1,
            400,
            1.4
          );
          box-shadow: none;
          margin-bottom: 1rem;
          text-shadow: none;
          strong {
            font-weight: bold;
          }
          span {
            display: inline-flex;
            width: 46px;
            height: 46px;
            object-fit: contain;
            border-radius: 100px;
            background-color: #41979b;
            margin-right: 1rem;
          }
        }
        p {
          @include font-family($body-font-family, 1em, $font-color-1, 400, 1.6);
          text-shadow: none !important;
          box-shadow: none;
        }
      }
    }
    .card {
      margin-bottom: 0;
      border: 0;
      border-top: 1px solid rgba(32, 60, 64, 0.1);
      align-items: flex-start;
      border-radius: 0px 0px 25px 25px;
      padding: 1.5rem;
      @media (max-width: 767.98px) {
        display: block;
        margin-left: 0;
        padding: 1rem;
      }

      img {
        border-radius: 14px;
        @media (max-width: 767.98px) {
          width: 100%;
          margin-bottom: 1rem;
        }
      }
      .card-body {
        padding-top: 0;
        padding-bottom: 0;
        @media (max-width: 767.98px) {
          padding: 0;
        }
        .card-title {
          @include font-family($body-font-family, 1em, $font-color-1, 600, 1.2);
          margin: 0;
          text-shadow: none;
        }
        .card-text {
          @include font-family($body-font-family, 1em, $font-color-1, 600, 1.6);
          text-shadow: none;
        }
      }
    }
    .carousel-indicators {
      left: auto;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      flex-direction: column;
      margin: 0;
      margin-right: -30px;
      li {
        display: block;
        width: 9px;
        height: 9px;
        background-color: #d5d5d5;
        border-radius: 100%;
        outline: none !important;
        &.active {
          background-color: #41979b;
        }
      }
    }
  }

  .btn-primary {
    border-radius: 50px;
    padding: 0.5rem 2rem;
    height: 54px;
    font-weight: bold;
    margin-bottom: 12px;
    .fa-twitter {
      font-size: 1.5em;
    }
  }
}
.twitter-link a {
  color: #fff;
  text-decoration: none;
}
</style>
