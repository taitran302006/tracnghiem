import {escapehtml } from "../utils/helpers.js"
export default function OptionsInQuestion(question ) {
  const isMulti = question.correct.length > 1 ; //corect=[0,1,2]
  let options_html=``;
  for (let [index, option] of question.options.entries()) { //<h1> đến <h6>
    options_html+=`
    <label>
      <input type="${ isMulti ? 'checkbox' : 'radio'}" name="option_${question.id}" 
      value="${index}"/>  
      ${escapehtml(option)}
    </label>`
  }
  return options_html
}
