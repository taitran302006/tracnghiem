import QuestionInTestView from "./QuestionInTestView.js";

export default function TestDetailView(test) {
  let cauhoi_html=``;
  console.log("test=", test)
  for (let i = 0; i < test.questions_arr.length; i++) {
      const question = test.questions_arr[i];
      cauhoi_html+=QuestionInTestView(i, question)
  }//for
  return `
    <form id="formtest">
      ${cauhoi_html}
      <button  class="btn" type="button">📤 Nộp bài</button>
      <div id="ketquatest"></div>
    </form>`
}
