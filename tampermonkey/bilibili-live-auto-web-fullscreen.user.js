// ==UserScript==
// @name         Bilibili 直播自动网页全屏
// @namespace    https://live.bilibili.com/
// @version      1.0.0
// @description  进入哔哩哔哩直播间后自动切换至网页全屏
// @match        https://live.bilibili.com/*
// @run-at       document-idle
// @grant        unsafeWindow
// ==/UserScript==

(() => {
  'use strict'

  const webFullscreenStatus = 1
  const checkInterval = 300
  const maxWait = 60000

  if (!/^\/(?:blanc\/)?\d+(?:\/|$)/.test(location.pathname)) {
    return
  }

  const startedAt = Date.now()
  const timer = setInterval(() => {
    const player = unsafeWindow.livePlayer
    const playerInfo = player?.getPlayerInfo?.()
    const isReady = playerInfo?.playurl && typeof player.setFullscreenStatus === 'function'

    if (isReady) {
      clearInterval(timer)
      if (!document.body.classList.contains('player-full-win')) {
        player.setFullscreenStatus(webFullscreenStatus)
        console.info('[直播自动网页全屏] 已切换至网页全屏')
      }
      return
    }

    if (Date.now() - startedAt >= maxWait) {
      clearInterval(timer)
      console.warn('[直播自动网页全屏] 等待直播播放器超时')
    }
  }, checkInterval)
})()
