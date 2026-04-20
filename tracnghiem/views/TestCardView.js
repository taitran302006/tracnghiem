export default function TestCardView(test) {
return `
<div class="card">
   <h3><a href="test.html?id=${test.id}">${test.title}</a></h3>
   <p>${test.description}</p>
</div>`
}
