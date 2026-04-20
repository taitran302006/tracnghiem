//models/QuesionModel.js
import { BASE_URL } from "../config.js";
import Question from "./Question.js";

export default class QuestionModel {
  static async getAll() {
    const res = await fetch(`${BASE_URL}/question.json`);
    const data = await res.json();
    const data_rows = Object.values(data)
    return data_rows.map(item => new Question(item)); //Trả về array obj Question
  }

  static get1Question = async (id) => {
    const res = await fetch(`${BASE_URL}question.json?orderBy="id"&equalTo=${id}`);
    const data = await res.json() ;  //  {  1=> {}  }
    const questionArr = Object.values(data); 
    const question = questionArr.length > 0 ? questionArr[0] : null;
    return new Question(question); 
  }

  static async getlistQuesion(questions_id) {  
    const arr = [] ;
    for (let question_id of questions_id) {
      const question = await this.get1Question(question_id)
      arr.push(question);
    }//for
    return arr;
  }
} //class
