import { defineComponentMetadata } from '@/components/define'
import { select } from '@/core/spin-query'
import { liveUrls } from '@/core/utils/urls'

const webFullscreenStatus = 1
const isPlayerReady = (player: any) =>
  player?.getPlayerInfo?.()?.playurl && typeof player.setFullscreenStatus === 'function'

export const component = defineComponentMetadata({
  name: 'autoWebFullscreen',
  displayName: '直播自动网页全屏',
  author: {
    name: 'Jazzwind',
    link: 'https://github.com/Jazzwind',
  },
  entry: async () => {
    const player = await select(() => {
      const p = unsafeWindow.livePlayer as any
      return isPlayerReady(p) ? p : null
    })
    console.debug('[直播自动网页全屏] 播放器已就绪')

    if (document.body.classList.contains('player-full-win')) {
      return
    }

    player.setFullscreenStatus(webFullscreenStatus)
    console.debug('[直播自动网页全屏] 已切换至网页全屏')
  },
  tags: [componentsTags.live],
  urlInclude: liveUrls,
})
