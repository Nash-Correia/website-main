<template>
  <div>
    <div class="container">
      <br />
      <br />
      <br />
      <h2 class="app-title text-center">
        The Start-up Boardroom: Building for the future
      </h2>
      <br />
      <div class="d-flex flex-wrap justify-content-center">
        <div
          v-for="(video, index) in videos"
          :key="`video${index}`"
          class="video-wrapper"
        >
          <iframe
            width="100%"
            height="212"
            :src="`https://www.youtube.com/embed/${video.youtubeId}`"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
          <div class="video-title">
            {{ video.title }}
          </div>
        </div>
      </div>
      <br /><br />
      <br /><br />
      <br /><br />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Startupboardroom',
  props: {},

  data: () => ({
    videos: [
      {
        title: 'Session 1: Governance Matters',
        youtubeId: 'RSOAMWTyQwM',
      },
      { title: 'Session 2: Business Lessons', youtubeId: 'LrN9gDQPx3g' },
      {
        title: 'Session 3: Do markets reward governance?',
        youtubeId: 'IaL2CbR8Wk4',
      },
      { title: 'Session 4: Private to public', youtubeId: 'BrwtgjgIe04' },
      {
        title: ' Session 5: Panel on disclosures and communications',
        youtubeId: 'Sn3QkkQ2V9k',
      },
      {
        title:
          'Session 6: All hands on deck: Dealing with uncertainty and event risk',
        youtubeId: 'PyHNhWs6ye4',
      },
      {
        title:
          'Session 7: A second life – The family office, philanthropy and beyond',
        youtubeId: 'rcSVYilNLsY',
      },
      {
        title:
          'Session 8: Leading with purpose – Creating a sustainable business',
        youtubeId: 'XKKrcRSiysk',
      },
    ],
  }),

  methods: {},
}
</script>
<style lang="postcss" scoped>
.video-wrapper {
  width: 33%;
  padding: 0px 16px;
  margin: 0px 0px 32px 0px;
  @media screen and (max-width: 768px) {
    width: 50%;
  }
  @media screen and (max-width: 499px) {
    width: 100%;
  }
}
.video-title {
  margin: 16px 0px 0px 0px;
  font-size: 18px;
  font-weight: bold;
}
</style>
