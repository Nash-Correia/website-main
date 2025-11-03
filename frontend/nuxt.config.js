require('dotenv').config({ path: '../.env' })
export default {
  mode: 'universal',
  target: 'server',
  /*
   ** Headers of the page
   */
  head: {
    title: "IiAS: India's leading corporate governance and proxy advisory firm",
    meta: [
      { charset: 'utf-8' },
      {
        name: 'viewport',
        content: 'minimum-scale=1, width=device-width, initial-scale=1.0',
      },
      {
        hid: 'description',
        name: 'description',
        content:
          'IiAS is a proxy advisory firm, dedicated to providing participants in the Indian market with independent opinion and research on corporate governance issues',
      },
      { property: 'og:locale', content: 'en_GB' },
      { property: 'og:site_name', content: 'IiAS' },
      { property: 'og:type', content: 'website' },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
  },

  pageTransition: 'fade',
  loading: {
    color: '#41979b',
    height: '3px',
  },
  /*
   ** Customize the progress-bar color
   */
  /*
   ** Global CSS
   */
  css: ['@assets/scss/app.scss'],

  styleResources: {
    sass: [],
    scss: ['@/assets/scss/imports/*.scss'],
    less: [],
    stylus: [],
  },

  /*
   ** Plugins to load before mounting the App
   */
  plugins: [
    { src: '~/plugins/youtubePlayer', ssr: false },
    '~/plugins/bootstrap-vue',
    '~/plugins/perfectScrollbar',
    '~/plugins/smoothScroll',
    { src: '~/plugins/vue-tweet-embed.js', ssr: false },
    { src: '~/plugins/click-outside.js', ssr: false },
  ],

  env: {
    baseURL: process.env.NUXT_BASE_URL,
    cmsURL: process.env.STRAPI_CMS_URL,
  },
  /*
   ** Nuxt.js dev-modules
   */
  buildModules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/dotenv',
    '@nuxtjs/date-fns',
    [
      '@nuxtjs/google-analytics',
      {
        id: process.env.GOOGLE_ANALYTICS_ID,
      },
    ],
  ],
  /*
   ** Nuxt.js modules
   */
  modules: [
    // Doc: https://axios.nuxtjs.org/usage
    '@nuxtjs/axios',
    '@nuxtjs/pwa',
    '@nuxtjs/apollo',
    '@nuxtjs/markdownit',
    '@nuxtjs/device',
    'bootstrap-vue/nuxt',
    'vue-social-sharing/nuxt',
    [
      'nuxt-fontawesome',
      {
        imports: [
          {
            set: '@fortawesome/free-solid-svg-icons',
            icons: ['fas'],
          },
          {
            set: '@fortawesome/free-brands-svg-icons',
            icons: ['fab'],
          },
        ],
      },
    ],
  ],
  bootstrapVue: {
    bootstrapCSS: false, // here you can disable automatic bootstrapCSS in case you are loading it yourself using sass
    bootstrapVueCSS: false, // CSS that is specific to bootstrapVue components can also be disabled. That way you won't load css for modules that you don't use
    componentPlugins: [], // Here you can specify which components you want to load and use
    directivePlugins: [], // Here you can specify which directives you want to load and use. Look into official docs to get a list of what's available
  },
  dotenv: {
    path: '../',
  },
  apollo: {
    clientConfigs: {
      default: {
        httpEndpoint: `${process.env.STRAPI_CMS_URL}graphql`,
      },
    },
  },
  markdownit: {
    injected: true,
    html: true,
  },

  /*
   ** Axios module configuration
   ** See https://axios.nuxtjs.org/options
   */
  axios: {},
  /*
   ** Build configuration
   */
  build: {
    /*
     ** You can extend webpack config here
     */
    babel: {
      presets({ isServer }) {
        return [
          [
            require.resolve('@nuxt/babel-preset-app'),
            // require.resolve('@nuxt/babel-preset-app-edge'), // For nuxt-edge users
            {
              buildTarget: isServer ? 'server' : 'client',
              corejs: { version: 3 },
            },
          ],
        ]
      },
    },
    extend(config, ctx) {},
    // postcss: {
    //   // Add plugin names as key and arguments as value
    //   // Install them before as dependencies with npm or yarn
    //   plugins: {
    //     // Disable a plugin by passing false as value
    //     'postcss-color-function': {},
    //     'postcss-discard-comments': {},
    //     'postcss-discard-empty': {},
    //     'postcss-extend': {},
    //     'postcss-import': {},
    //     'postcss-mixins': {},
    //     'postcss-nested': {},
    //     'postcss-simple-vars': {},
    //   },
    //   preset: {
    //     // Change the postcss-preset-env settings
    //     autoprefixer: {
    //       grid: true,
    //     },
    //   },
    // },
  },
}
