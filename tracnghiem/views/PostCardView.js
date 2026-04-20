export default function PostCardView(post) {
  if (post===undefined) return ""
  return `
  <div class="post">
      <img src="${post?.image}">
      <div>
         <h3> <a href="post.html?id=${post.id}">  ${post.title } </a> </h3>
         <p> <span> Ngày: ${new Date(post.date).toLocaleDateString("vi")} <span>
             <span> Xem: ${post.views} </span>
         </p>
      </div>
    </div>
  `;
}
