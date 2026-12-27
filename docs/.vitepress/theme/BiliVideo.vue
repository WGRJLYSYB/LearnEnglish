<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

/**
 * B 站视频嵌入组件。
 *
 * 循环播放是近似实现：iframe 属于跨域文档，外层 JS 无法访问其中的 <video>，
 * 也就无法监听 ended 事件或读取播放进度。因此 loop 只能按 duration 秒计时，
 * 到点后重新挂载 iframe 从头播放。用户拖动进度条、暂停或缓冲都会让重播时刻偏移。
 * 若开启 loop 却没有提供有效的 duration，组件会退化为不循环并在控制台告警。
 */
const props = defineProps({
  bvid: {
    type: String,
    required: true,
    validator: (value) => /^BV[0-9A-Za-z]+$/.test(value),
  },
  page: { type: [Number, String], default: 1 },
  autoplay: { type: Boolean, default: false },
  danmaku: { type: Boolean, default: false },
  loop: { type: Boolean, default: false },
  duration: { type: Number, default: 0 },
})

const reloadKey = ref(0)
let timer = null

const src = computed(() => {
  const query = new URLSearchParams({
    bvid: props.bvid.trim(),
    page: String(props.page),
    autoplay: props.autoplay ? '1' : '0',
    danmaku: props.danmaku ? '1' : '0',
    high_quality: '1',
  })
  // 始终拼出完整的 https 地址；reloadKey 让每次重载都拥有新的 URL。
  return `https://player.bilibili.com/player.html?${query.toString()}#r${reloadKey.value}`
})

function clearLoopTimer() {
  if (timer !== null) {
    clearTimeout(timer)
    timer = null
  }
}

function armLoop() {
  clearLoopTimer()
  if (!props.loop) return

  if (!Number.isFinite(props.duration) || props.duration <= 0) {
    console.warn('BiliVideo: loop=true 但未提供有效的 duration（秒），循环不生效。')
    return
  }

  // 多留 2 秒缓冲，重播时组件会重新挂载 iframe 并开始下一轮计时。
  timer = setTimeout(() => {
    reloadKey.value += 1
    armLoop()
  }, props.duration * 1000 + 2000)
}

onMounted(armLoop)
watch(() => [props.loop, props.duration], armLoop)
watch(
  () => [props.bvid, props.page, props.autoplay, props.danmaku],
  () => {
    reloadKey.value += 1
    armLoop()
  },
)
onBeforeUnmount(clearLoopTimer)
</script>

<template>
  <div class="bili-video">
    <iframe
      :key="reloadKey"
      :src="src"
      :title="`B 站视频 ${bvid} · P${page}`"
      scrolling="no"
      frameborder="0"
      allowfullscreen
      allow="fullscreen; accelerometer; gyroscope; picture-in-picture"
      referrerpolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</template>

<style scoped>
.bili-video {
  position: relative;
  width: 100%;
  height: 0;
  padding-top: 56.25%;
  margin: 1.5em 0;
  overflow: hidden;
  border-radius: 18px;
  background: #081412;
  box-shadow:
    0 18px 45px rgba(12, 57, 47, 0.16),
    0 2px 6px rgba(12, 57, 47, 0.1);
}

.bili-video iframe {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

@media (max-width: 639px) {
  .bili-video {
    margin: 1.15em 0;
    border-radius: 12px;
  }
}
</style>
