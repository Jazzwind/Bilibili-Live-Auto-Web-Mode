# PR 标题

`[新增组件] 直播自动网页全屏`

# PR 正文

## [新增组件] 直播自动网页全屏

进入直播间并等待播放器就绪后, 自动执行一次切换至网页全屏.

### 实现方式

- 复用 `直播自动切换最高画质` 组件的播放器等待方式.
- 等待 `unsafeWindow.livePlayer` 和直播播放地址就绪.
- 调用 `setFullscreenStatus(1)` 进入网页全屏.
- 页面已经包含 `player-full-win` 时不重复切换.
- 组件只在进入直播间时执行一次, 用户之后仍可手动退出网页全屏.

### 功能边界

本组件只处理不需要浏览器全屏授权的网页全屏模式. 浏览器完整全屏通常要求
用户手势, 因此不在本次实现范围内.

相关 Issue: #965

### 验证

- [x] 已在实际哔哩哔哩直播间验证自动进入网页全屏.
- [x] `pnpm run check-pr-files`
- [x] `pnpm run type`
- [x] `pnpm run lint-check`
- [x] 使用本地开发服务器单独编译 `component/live/auto-web-fullscreen`.
