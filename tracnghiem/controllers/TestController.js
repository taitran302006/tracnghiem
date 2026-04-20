//controllers/TestController.js
import TestModel from "../models/TestModel.js";
import TestCardView from "../views/TestCardView.js";
import TestDetailView from "../views/TestDetailView.js";

export default class TestController {
  static async showTests() {
    const tests = await TestModel.getAll();
    const container = document.getElementById("cacbaitest");
    const code_html = tests.map( s => TestCardView(s)).join('');
    container.innerHTML=`
      <h2>&#128221;Danh sách các bài test</h2>
      <div class="cards">${code_html} </div>
    `;
  }

  static async showTestDetail(id) {
    const test = await TestModel.get1Test(id);
    const container = document.getElementById("baitest");
    const code_html = TestDetailView(test);
    container.innerHTML=`
      <h2>&#128221; ${test.title}</h2>
      <div class="timer">⏱ <span id="timer">00:00</span></div>
      ${code_html}
    `;
    TestController.hiendongho(test.duration);
    document.querySelector(".btn").addEventListener("click", (e) => TestController.danhgia(e, test))
  }
  static hiendongho(duration){
    //hiện đồng hồ
    const timerElement = document.getElementById("timer");
    let seconds = 0;
    setInterval(() => {
      seconds++;
      let mins = String(Math.floor(seconds / 60)).padStart(2, '0');
      let secs = String(seconds % 60).padStart(2, '0');

      timerElement.innerHTML = `Phút giây: ${mins}:${secs} . Còn ${duration-seconds} giây`;
    }, 1000);
  }


} //class
