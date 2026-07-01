/* ------------------------------------------------------------
   Homepage: load posts.json and render the article list.
   To add a new post: create the HTML file in /posts,
   then add an entry to posts.json (newest first).
   ------------------------------------------------------------ */

(function () {
  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  var listEl = document.getElementById("post-list");
  if (!listEl) return;

  fetch("posts.json", { cache: "no-cache" })
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (posts) {
      if (!Array.isArray(posts) || posts.length === 0) {
        listEl.innerHTML = '<li class="state">还没有文章。</li>';
        return;
      }
      listEl.innerHTML = posts.map(renderCard).join("");
    })
    .catch(function (err) {
      // fetch() fails when opening index.html directly via file://
      listEl.innerHTML =
        '<li class="state">无法加载文章列表。请通过本地服务器或 GitHub Pages 打开本页。<br><small>(' +
        escapeHtml(String(err.message)) +
        ")</small></li>";
    });

  function renderCard(post) {
    var thumb = post.thumb
      ? '<img class="post-card__thumb" src="' +
        escapeAttr(post.thumb) +
        '" alt="" loading="lazy" />'
      : "";
    var tag = post.tag
      ? '<span class="tag">' + escapeHtml(post.tag) + "</span>"
      : "";
    return (
      '<li><a class="post-card" href="' +
      escapeAttr(post.url) +
      '">' +
      thumb +
      '<div class="post-card__body">' +
      '<h2 class="post-card__title">' +
      escapeHtml(post.title) +
      "</h2>" +
      '<p class="post-card__excerpt">' +
      escapeHtml(post.excerpt || "") +
      "</p>" +
      '<div class="post-card__meta">' +
      escapeHtml(post.date || "") +
      tag +
      "</div>" +
      "</div>" +
      "</a></li>"
    );
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, "&quot;");
  }
})();
