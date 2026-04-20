//models/TestModel.js
import { BASE_URL } from "../config.js";
import Test from "./Test.js"
import QuestionModel from "./QuestionModel.js"

export default class TestModel {
 static async getAll() { //lất tất cả test
   const res = await fetch(`${BASE_URL}/test.json`);
   const data = await res.json();
   console.log("data=", data)
   const data_rows = Object.values(data)
   return data_rows.map( item => new Test(item)); // Trả về array obj Test 
 }

 static async getHotTests() {//lấy các test nổi bật
   const tests = await this.getAll();
   return tests.filter(p => p.hot === true);
 }
  
 static async get1Test(id) { //lấy 1 test 
   const res = await fetch(`${BASE_URL}/test.json?orderBy="id"&equalTo=${id}`);
   const data = await res.json();
   const testArr = Object.values(data); 
   const t = testArr.length > 0 ? testArr[0] : null;
   let test = new Test( t )
   test.questions_arr = await QuestionModel.getlistQuesion(test.questions_id);
   return test; // Trả về object Test
  }
}  //class
