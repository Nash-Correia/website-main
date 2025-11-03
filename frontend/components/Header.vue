<template>
  <header class="app-header" :class="{ 'navbar--hidden': !showNavbar }">
    <b-container>
      <b-navbar toggleable="lg" type="light" class="p-0">
        <b-navbar-brand href="/">
          <img src="@/assets/images/IiAS-logo.png" alt="iias logo" srcset />
          <!-- Logo -->
        </b-navbar-brand>

        <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

        <b-collapse id="nav-collapse" is-nav>
          <!-- Right aligned nav items -->
          <b-navbar-nav class="ml-auto">
            <b-nav-item-dropdown text="Institutional Eye">
              <nuxt-link to="/institutional-eye">Institutional EYE</nuxt-link>
              <nuxt-link to="/specials">Specials</nuxt-link>
              <nuxt-link to="/data-sciences">Data Sciences</nuxt-link>
            </b-nav-item-dropdown>

            <a
              href="https://www.iiasadrian.com/"
              target="_blank"
              class="nav-link"
              >Adrian</a
            >
            <!-- All products -->
            <b-nav-item-dropdown text="Products">
              <a class="has-menu">
                <div class="d-flex items-center">
                  <i class="icon" style="width: 24px">
                    <b-img :src="require(`@/assets/images/check-pad.svg`)" />
                  </i>
                  Voting Advisory
                </div>
                <b-nav-item-dropdown class="sub-menu">
                  <nuxt-link to="/voting-guidelines" target="_blank"
                    >Voting Guidelines</nuxt-link
                  >
                  <nuxt-link to="/coverage-list" target="_blank"
                    >Coverage List</nuxt-link
                  >
                  <nuxt-link to="/voting-recommendation" target="_blank"
                    >Voting Recommendations</nuxt-link
                  >
                  <nuxt-link to="/sample-voting-reports" target="_blank"
                    >Sample Report</nuxt-link
                  >
                </b-nav-item-dropdown>
              </a>
              <a href="https://www.iiasadrian.com" target="_blank">
                <i class="icon" style="width: 27px">
                  <b-img :src="require(`@/assets/images/pie.svg`)" />
                </i>
                Voting Analytics
              </a>
              <a
                href="https://www.iiascompayre.com/introduction"
                target="_blank"
              >
                <i class="icon" style="width: 27px">
                  <b-img :src="require(`@/assets/images/calendar.svg`)" />
                </i>
                Compayre
              </a>
              <a href="/governance-Scorecard">
                <i class="icon" style="width: 25px">
                  <b-img :src="require(`@/assets/images/check-note-pad.svg`)" />
                </i>
                Governance Scorecard
              </a>
              <a href="/esg">
                <i class="icon" style="width: 25px">
                  <b-img :src="require(`@/assets/images/esg.svg`)" />
                </i>
                ESG Advisory
              </a>
              <a href="/second-party-opinion">
                <i class="icon" style="width: 25px">
                  <b-img :src="require(`@/assets/images/second-opinion.svg`)" />
                </i>
                Second Party Opinion
              </a>
            </b-nav-item-dropdown>

            <!-- Research -->
            <b-nav-item-dropdown text="Events">
              <nuxt-link to="/webinars">Webinars</nuxt-link>
              <a href="/conference-registrations" target="_blank">
                Conference Registration
              </a>
              <nuxt-link to="/startup-boardroom"
                >The Start-up Boardroom: Building for the future</nuxt-link
              >
            </b-nav-item-dropdown>

            <!-- Media -->
            <!-- <b-nav-item-dropdown text="Media">
              <nuxt-link to="/media" class="has-menu"
                >IIAS in the News
                <b-nav-item-dropdown class="sub-menu media">
                  <a href="https://www.iiasadrian.com" target="_blank"
                    >Print + Digital</a
                  >
                  <a href="https://www.iiasadrian.com" target="_blank"
                    >Electronic</a
                  >
                </b-nav-item-dropdown>
              </nuxt-link>
              <nuxt-link to="/media#sec-3">Videos</nuxt-link>
              <nuxt-link to="/media#sec-4">Governance and ESG News</nuxt-link>
            </b-nav-item-dropdown> -->

            <!-- About -->
            <b-nav-item-dropdown text="About">
              <nuxt-link to="/news-room" class="has-menu"
                >IIAS in the News
                <b-nav-item-dropdown class="sub-menu media">
                  <nuxt-link
                    :to="{ path: '/news-room', hash: '#sec-2' }"
                    @click.native="event => event.stopPropagation()"
                    >Print + Digital</nuxt-link
                  >
                  <nuxt-link
                    to="/news-room#sec-3"
                    @click.native="event => event.stopPropagation()"
                    >Electronic</nuxt-link
                  >
                </b-nav-item-dropdown>
              </nuxt-link>
              <nuxt-link to="/about">Company Profile</nuxt-link>
              <nuxt-link to="/about#mangemenet">Management</nuxt-link>
              <nuxt-link to="/about#directors">Board Of Directors</nuxt-link>
              <nuxt-link to="/about#policies">Policies</nuxt-link>
              <nuxt-link to="/about#disclosures">Disclosures</nuxt-link>
              <nuxt-link to="/media-release">Media Releases</nuxt-link>
              <nuxt-link to="/Contact">Contact</nuxt-link>
            </b-nav-item-dropdown>

            <!-- Login -->
            <b-nav-item-dropdown text="Logins" class="btn-login">
              <!-- <nuxt-link to="/">Voting Advisory</nuxt-link> -->
              <a
                href="https://www.iiasadrian.com/account/login/"
                target="_blank"
                >Adrian</a
              >
              <a href="https://smart.iias.in/account/login/" target="_blank"
                >Voting Management</a
              >
            </b-nav-item-dropdown>
          </b-navbar-nav>
        </b-collapse>
      </b-navbar>
    </b-container>
  </header>
</template>

<script>
let OFFSET = 90
export default {
  name: 'Header',
  data: () => ({
    showNavbar: true,
    lastScrollPosition: 0,
    scrollValue: 0,
  }),

  mounted() {
    this.lastScrollPosition = window.pageYOffset
    window.addEventListener('scroll', this.onScroll)
  },

  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll)
  },

  methods: {
    onScroll() {
      if (window.pageYOffset < 0) {
        return
      }
      if (Math.abs(window.pageYOffset - this.lastScrollPosition) < OFFSET) {
        return
      }
      this.showNavbar = window.pageYOffset < this.lastScrollPosition
      this.lastScrollPosition = window.pageYOffset
    },
    openLink(url) {
      window.open(url, '_blank')
    },
  },
}
</script>

<style lang="scss">
@import '~assets/scss/utils/variables', '~assets/scss/utils/mixins';
.app-header {
  position: fixed;
  z-index: 999;
  left: 0;
  top: 0;
  width: 100%;
  background: white;
  transform: translate3d(0, 0, 0);
  transition: 0.2s all ease-out;
  &.navbar--hidden {
    transform: translate3d(0, -100%, 0);
  }
}
.navbar {
  .navbar-nav {
    align-items: center;
    padding: 1.5rem 0;
    @media (max-width: 991.98px) {
      display: block;
    }
    .nav-link {
      padding: 0.4rem 0.6rem !important;
      margin-right: 1rem;
      border-radius: 4px;
      @include font-family(inherit, 1em, $font-color-1, 500, 1);
      &:last-child {
        margin-right: 0;
      }
      color: $font-color-2;
      @media (max-width: 991.98px) {
        padding: 1rem;
      }
      &:hover {
        text-decoration: none;
        color: $primary-color !important;
      }
      &.dropdown-toggle {
        position: relative;
        &::after {
          content: '';
          height: 6px;
          width: 6px;
          border-style: solid;
          border-color: black;
          border-width: 0px 1px 1px 0px;
          transform: rotate(45deg);
          transition: border-width 150ms ease-in-out;
          margin-left: 0.5em;
          vertical-align: 0.22em;
        }
      }
    }
    .dropdown-menu {
      border-radius: 20px;
      box-shadow: 0 3px 50px 0 rgba(118, 126, 142, 0.21);
      background-color: #ffffff;
      border: 0;
      padding: 2rem 0;
      left: auto;
      right: 0;
      @media (max-width: 991.98px) {
        width: 100%;
      }
      a {
        @include font-family(inherit, 1em, $font-color-1, 500, 1);
        @include flex(center, normal);
        padding: 0.6rem 2rem;
        white-space: nowrap;
        .icon {
          display: block;
          margin-right: 1rem;
          img {
            max-width: 100%;
          }
        }
      }
    }
    .btn-login {
      .nav-link {
        width: 123px;
        height: 44px;
        background-color: $primary-color;
        border-radius: 22px;
        padding: 0.6rem 0.2rem;
        text-align: center;
        color: white;
        border-bottom-right-radius: 0;
        line-height: 1.8;
        &:after {
          border-color: white;
        }
        &:hover {
          background-color: #1f6063;
          color: white !important;
        }
      }
    }
    .nuxt-link-active {
      color: $font-color-1;
      &:hover {
        text-decoration: none;
        color: $primary-color;
      }
    }

    @media (max-width: 991.98px) {
      display: block;
    }
    @media (min-width: 992px) {
      .b-nav-dropdown {
        .dropdown-menu {
          &.show {
            display: none !important;
          }
        }
        &:hover {
          .dropdown-menu {
            display: block !important;
          }
        }
      }
    }
  }
}
.has-menu {
  position: relative;
  @media (max-width: 991.98px) {
    flex-direction: column;
    align-items: flex-start !important;
  }
  &:after {
    position: absolute;
    content: '';
    right: 30px;
    top: 40%;
    width: 10px;
    height: 10px;
    border: 2px solid $primary-color;
    border-left: none;
    border-bottom: none;
    transform: rotate(45deg) translateY(-40%);
    @media (max-width: 991.98px) {
      top: 10px;
      transform: rotate(45deg) translateY(10px);
    }
  }
  .sub-menu {
    display: none;
    position: absolute;
    right: -165px;
    top: 0px;
    width: 170px;
    background-color: #fff;
    border-radius: 20px;
    box-shadow: 0 3px 50px 0 rgba(118, 126, 142, 0.21);
    .dropdown-toggle {
      display: none !important;
    }
    li {
      padding: 15px 10px;
      text-align: left;
    }
    &.research {
      opacity: 0;
      @media (max-width: 991.98px) {
        opacity: 1;
        .dropdown-menu {
          margin-left: -50px;
          width: 250px;
          left: 24px;
          position: relative;
        }
      }
    }
    &.media {
      ul {
        right: 20px;
      }
    }
    @media (max-width: 991.98px) {
      position: relative;
      right: auto;
      margin-top: 15px;
      width: 100%;
      display: block;
      box-shadow: none;
      .dropdown-menu {
        display: block;
        box-shadow: none;
        border: 1px solid rgba(0, 0, 0, 0.1);
        padding: 1rem 0;
        border-radius: 10px;
      }
    }
  }
  &:hover {
    .sub-menu {
      display: block;
    }
  }
  &.research {
    &:hover {
      .sub-menu {
        opacity: 1;
      }
    }
  }
}
.sub-menu.research {
  top: 25px;
  padding: 0px !important;
  @media (max-width: 991.98px) {
    margin-top: 0px;
  }
  .dropdown-toggle {
    display: none !important;
  }
}
</style>
