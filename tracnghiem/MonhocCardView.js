export default class MonhocCardView {
  static render(subject) {
    const div = document.createElement("div");
    div.className = "subject-card";
    div.innerHTML = `
      <h3>${subject.name}</h3>
      <p>Trạng thái: ${subject.status || ""}</p>
    `;
    document.getElementById("monhoc-container").appendChild(div);
  }
  
}
