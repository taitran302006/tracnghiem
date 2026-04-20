//controllers/HomeController.js
import TestCardView from "../views/TestCardView.js";
import TestModel from "../models/TestModel.js";
import SubjectCard2View from "../views/SubjectCard2View.js";
import SubjectModel from "../models/SubjectModel.js";
import PostCard2View from "../views/PostCard2View.js";
import PostModel from "../models/PostModel.js";


export default class HomeController {
    static async showHotTests() {
        const tests = await TestModel.getHotTests();
        const container = document.getElementById("cacbaitestnoibat");

        const code_html = tests.slice(0,15).map( t => TestCardView(t)).join('');
        container.innerHTML=`
        <h2>&#128221; Các bài test nổi bật</h2>
        <div class="cards">${code_html} </div>
        `;
    } 

    static async showActiveSubjects() {
        const subjects = await SubjectModel.getAll();
        const container = document.getElementById("cacmonhoc");

        const code_html = subjects.slice(0, 12).map( s => SubjectCard2View(s)).join('');
        container.innerHTML=`
        <h2>&#128218; Các môn học</h2>
        <div class="cards">${code_html} </div>
        `
    }

    static async showActivePosts() {
        const posts = await PostModel.getActivePosts();
        const arr =  posts.slice(0, 10) ;//10phần từ
        /* 
            [ {id:1, title:""""}, {id:2, title:""""},  }]
        */
        const arr2 = arr.map( p => PostCard2View(p)); //10 phần tử
        /*
            ["<div>...</div>" , "<div>...</div>", "div>...</div>" ]
        */
        const code_html = arr2.join('');

       // const code_html = posts.slice(0, 10).map(p => PostCard2View(p)).join('');



        document.querySelector("#cacbaiviet").innerHTML=`
            <h2>&#128218; Các bài viết</h2>
            <ul class="guide-list">${code_html} </ul>
        `
    }

} //class
