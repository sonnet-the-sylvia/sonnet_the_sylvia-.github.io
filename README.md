# Sylvia 的博客

一个简洁的纯静态 HTML 博客，适合发布"文字 + 图片"的图文内容（类似公众号推文）。
无需任何构建工具或框架，直接用 GitHub Pages 托管即可。

## 目录结构

```
.
├── index.html            # 首页（文章列表）
├── about.html            # 关于页
├── posts.json            # 文章列表数据（首页读取它来生成列表）
├── posts/                # 每篇文章一个 HTML 文件
│   ├── _template.html    # 新文章模板（复制它来写新文章）
│   ├── 2026-07-01-hello.html
│   └── 2026-06-28-walk.html
└── assets/
    ├── css/style.css     # 全站样式
    ├── js/main.js        # 首页渲染文章列表的脚本
    └── images/           # 图片放这里
```

## 如何发布一篇新文章（三步）

**1. 复制模板，写正文**

复制 `posts/_template.html`，重命名为类似 `posts/2026-07-05-my-post.html`
（建议用「日期-英文标题」命名）。打开它，改标题、日期，把正文写在 `article__content` 里。

常用写法：

- 一段文字：`<p>你的文字</p>`
- 一张带说明的图片：
  ```html
  <figure>
    <img src="../assets/images/photo.jpg" alt="描述" />
    <figcaption>图片说明</figcaption>
  </figure>
  ```
- 小标题：`<h2>标题</h2>`
- 引用：`<blockquote>强调的话</blockquote>`

**2. 放入图片**

把图片文件放进 `assets/images/`，在文章里用 `../assets/images/文件名` 引用。

**3. 把文章加进首页列表**

打开 `posts.json`，在**最前面**加一段（新文章放最上面）：

```json
{
  "title": "我的新文章",
  "url": "posts/2026-07-05-my-post.html",
  "date": "2026-07-05",
  "tag": "随笔",
  "thumb": "assets/images/photo.jpg",
  "excerpt": "列表里显示的一两句摘要。"
}
```

保存并推送到 GitHub，几分钟后网站就会更新。

## 本地预览

因为首页用 JavaScript 读取 `posts.json`，直接双击打开 `index.html` 可能无法加载列表。
请用一个本地服务器预览：

```bash
# 在项目根目录执行（Python 自带）
python3 -m http.server 8000
# 然后浏览器打开 http://localhost:8000
```

## 部署到 GitHub Pages

1. 把代码推送到 GitHub 仓库。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 下，Source 选 **Deploy from a branch**，
   分支选 `main`，目录选 `/ (root)`，保存。
4. 等一两分钟，即可通过 Pages 提供的网址访问。

> 提示：若希望网址是 `https://用户名.github.io/`，仓库名需正好是 `用户名.github.io`。
> 本仓库名带了额外字符，可能会以「项目页」形式发布在带路径的网址下。

## 自定义

- 想换主题色？改 `assets/css/style.css` 顶部的 `--accent`。
- 想改站点名 / 页脚？在各 HTML 里搜索 `Sylvia` 替换即可。
