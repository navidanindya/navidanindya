<template>
  <!-- Let readers pause the loop by tapping the recording or using the keyboard. -->
  <button type="button" class="block w-full rounded-lg" :aria-label="playing ? 'Pause recording' : 'Play recording'" @click="togglePlayback">
    <!-- Bind the muted property as well as the attribute so autoplay stays muted. -->
    <video ref="video" v-bind="$attrs" :muted.prop="true" @play="playing = true" @pause="playing = false">
      <slot />
    </video>
  </button>
</template>

<script>
export default {
  inheritAttrs: false,
  // Keep the button label in sync with the actual playback state.
  data () {
    return { playing: false }
  },
  methods: {
    // Toggle playback without showing the browser's control bar.
    async togglePlayback () {
      const video = this.$refs.video
      if (video.paused) {
        await video.play()
      } else {
        video.pause()
      }
    }
  }
}
</script>
