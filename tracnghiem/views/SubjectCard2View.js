export default function SubjectCard2View(subject) {
  return `
    <div class="card">
        <h3> <a href="subject.html?id=${subject.id}"> ${subject.name}</a></h3>
    </div>
  `
}
