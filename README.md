# Bloom for You · 1218

妈妈的专属花店是一份四章互动生日贺卡。打开店门，收集六种鲜花，系好花束丝带，再拆开写给妈妈的信。

## 本地预览

双击 `index.html` 用浏览器打开即可。页面没有构建步骤，也可以由任意静态服务器提供。电脑与手机在同一网络时，可在项目目录运行 `python -m http.server 8000`，再用手机浏览器访问电脑局域网地址的 8000 端口进行真机预览。

## 修改内容与素材

- 在 `js/config.js` 修改店名、营业告示、章节标题、花名、花语、祝福、日期和信件。信件位于 `letter`，每个 `paragraphs` 数组项对应一段。
- 外景路径由 `storefront` 指定。每朵花默认使用 `assets/images/flowers/<id>.svg`，可为对应配置项添加 `image`，指定新图片的相对路径。正式素材的构图、路径和提示词见 [ASSETS.md](ASSETS.md)。
- 若加入背景音乐，将有使用权的音频放在 `assets/audio/`，把 `music` 改为文件相对路径。音乐按钮仅在配置路径后显示，播放由用户主动开启，翻章时连续播放。
- `index.html` 定义章节结构，`css/style.css` 负责版式与动画，`js/main.js` 控制交互。

## GitHub Pages

1. 审阅公开范围和信件文案后，将项目文件放在 GitHub 仓库根目录，保留资源目录结构。
2. 在仓库设置中打开 **Pages**，将发布来源设置为从分支部署，选择包含贺卡的分支和根目录 `/ (root)`，保存。
3. 等待 Pages 构建完成，打开设置页提供的访问链接。发送前，建议使用手机和微信打开链接，从店门完整体验到信件。

参见 [GitHub Pages 发布来源设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

