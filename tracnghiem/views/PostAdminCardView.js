export default function PostAdminCardView(key, post) {
  if (post==undefined) return "";
  return `
  <div class="post">
      <img src="${post.image}">
      <div>
         <h3> <a href="post.html?id=${post.id}"> ${post.title}</a> </h3>
         <p>
            <span> Ngày: ${new Date(post.date).toLocaleDateString("vi")} <span>
         </p>
         <p>
            <button class="btn-xoa" data-id="${post.id}" data-key="${key}"> &#128465; Xóa</button>  
            <a href="admin-post-edit.html?id=${post.id}" class="btn-sua" data-id="${post.id}" data-key="${key}"> &#128221; Sửa</a>  
         </p>
      </div>
    </div>
  `;
}
