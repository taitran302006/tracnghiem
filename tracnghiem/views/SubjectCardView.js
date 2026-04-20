export default function SubjectCardView(subject) {
if (subject===undefined) return ""
return `
    <div class="card">
      <h3> <i class="${subject.icon}"></i> 
           <a href="subject.html?id=${subject.id}"> ${subject.name}</a>
      </h3>
      <p>${subject.description}</p>
    </div>
  `
}
