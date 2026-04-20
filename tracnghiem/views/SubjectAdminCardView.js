export default function SubjectAdminCardView(key, subject) {
  if (subject==undefined) return "";
  return `
  <div class="subject">
    <p> ${subject.id} </p>
    <p> <a href="subject.html?id=${subject.id}"> ${subject.name}</a> </p>
    <p> ${subject.order} </p>
    <p> ${ subject.status} </p>
    <p>
       <button class="btn-xoa" data-id="${subject.id}" data-key="${key}"> &#128465; Xóa</button>  
       <a href="admin-subject-edit.html?id=${subject.id}" class="btn-sua"> &#128221; Sửa</a> 
    </p>
    </div>
  `
}
