# Bilibili 直播自动网页全屏

进入直播间后，脚本等待播放器准备好，自动切换一次网页全屏。手动退出后，脚本不会再次切换。

[Bilibili-Evolved v2.11.5 正式版](https://github.com/the1812/Bilibili-Evolved/discussions/5839) 已提供同名组件。使用该版本时，可在功能库中搜索并启用“直播自动网页全屏”。建议只启用一种实现，以免重复触发。

## 仓库内容

- [独立用户脚本](tampermonkey/bilibili-live-auto-web-fullscreen.user.js) 可在支持用户脚本的扩展中安装。它只匹配直播间页面。
- [组件提案源码](Bilibili-Evolved/registry/lib/components/live/auto-web-fullscreen/) 和 [提案说明](PR_DESCRIPTION.md) 记录早期实现。它们基于 [上游源码快照](https://github.com/the1812/Bilibili-Evolved/tree/947ae9b81b79ee5995ebae723f5c455a55b29bce)。上游发布的实现见 [PR #5748](https://github.com/the1812/Bilibili-Evolved/pull/5748)。
- 组件目录保留了[上游许可说明](Bilibili-Evolved/LICENCE.md)。完整的 Bilibili-Evolved 请从[上游项目](https://github.com/the1812/Bilibili-Evolved)获取。

网页全屏只占满浏览器的页面区域，浏览器标签栏和系统任务栏仍然可见。
