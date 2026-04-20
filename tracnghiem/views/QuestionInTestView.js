import OptionsInQuestion from "./OptionsInQuestion.js"

export default function QuestionInTestView(index, question) {
return `
   <div class="question" question_id="${question.id}">
      <h3>Câu ${index + 1 }: ${question.content} </h3>
      <div class="options"> ${OptionsInQuestion( question )} </div>
      <div class="ketqua"></div>
    </div>
  `
}
