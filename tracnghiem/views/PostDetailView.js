export default function PostDetailView(post) {
return `
<div>
    <h3> ${post.title} </h3>
    <p> <span> Ngày: ${new Date(post.date).toLocaleDateString("vi")} <span>
        <span> Xem: ${post.views} </span>
    </p>
    <div>${post.content}</div>
</div>
`
}
