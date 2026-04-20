export default function PostCard2View(post) {
  return `<li><a href="post.html?id=${post.id}"> ${post.title}</a></li>`
}
