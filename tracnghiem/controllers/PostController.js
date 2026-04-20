//controllers/PostController.js
import PostModel from "../models/PostModel.js";
import PostCardView from "../views/PostCardView.js";
import PostDetailView from "../views/PostDetailView.js";
import PostAdminCardView from "../views/PostAdminCardView.js";
import SubjectModel from "../models/SubjectModel.js";
import TopicModel from "../models/TopicModel.js";

export default class PostController {
  static async showPosts() {
      const posts = await PostModel.getAll();
      const container = document.getElementById("posts");
      const arr = posts.map( bv => PostCardView(bv));
      const code_html = arr.join('');
      container.innerHTML=`
        <h2>&#128218; Danh sách các bài viết</h2>
        <div class="posts">${code_html} </div>
      `;
  }//showPosts

  static async showPostDetail(id) {
      if (!id) return ;
      const post = await PostModel.get1Post(id);
      const container = document.getElementById("post");
      const code_html = PostDetailView(post);
      container.innerHTML=`
      <h2>&#128218; Chi tiết bài viết</h2>
      <div class="post">${code_html} </div>
      `;
  }

  static async showAdminPosts() {
    const data = await PostModel.getForAdmin();
    /* {
          "-Nabc123": { "title": "Bài 1", "content": "..." },
          "-Ndef456": { "title": "Bài 2", "content": "..." }
        }
    */
    const main = document.querySelector("main");
    let code_html =``; 

    Object.entries(data).map( ([key, post]) => code_html+= PostAdminCardView(key, post) )

    main.innerHTML=`
     <section id="posts">
      <h2>
        &#128218; Quản trị bài viết 
        <a class="addpost" href="admin-post-add.html">Thêm bài viết </a>
      </h2>
      <div class="posts">${code_html} </div>
      </section>
    `;

    //gán sự kiện click cho tất cả các nút xóa
    document.querySelectorAll(".btn-xoa").forEach( button => {
        button.addEventListener("click", (e) => {
            const key = e.target.getAttribute('data-key');
            PostModel.xoa1Post(key);
        })
    })
} //showAdminPosts

  static async showFormAddPost(){
      //hiện selectbox subject
      const subjects = await SubjectModel.getAll();
      const subject_html= subjects.map(s=>`<option value="${s.id}">${s.name}</option>`).join('');
      document.querySelector("main").innerHTML=`
        <h2> &#10133; Thêm bài viết <a class="addpost" href="admin-posts.html">Quản trị post </a></h2>
        <form class="formaddpost" id="formaddpost"> 
          <div>Tiêu đề <input type="text" name="title"></div>
          <div>Hình ảnh <input type="text" name="image"></div>
          <div>Ngày <input type="date" name="date"></div>
          <div>Tác giả <input type="text" name="author"></div>
          <div>Môn học <select name="subject_id" id="subject_id">${subject_html}</select> </div>
          <div>Chủ đề <select name="topic_id" id="topic_id"></select></div>
          <div class="noidung"> Nội dung <textarea name="content" id="content"></textarea> </div>
          <div class="button"> <button type="button" class="nut" >Thêm bài viết</button> </div>
        </form>
      `;
      document.querySelector("#subject_id").onchange= async function(){
        const subject_id = this.value
        const topics = await TopicModel.getTopicsInSubject(subject_id)
        const topic_html= topics.map(tp=>`<option value="${tp.id}">${tp.name}</option>`).join('');
        document.querySelector("#topic_id").innerHTML= topic_html
      }

      //khởi tạo editor 
      let editorInstance;
      ClassicEditor.create(document.querySelector('#content')).then(editor=>{editorInstance=editor;})

      document.querySelector(".formaddpost .nut").addEventListener("click", function(e){
        e.preventDefault();
        const form = document.querySelector("#formaddpost");
        const data = {
          id:-1, 
          title : form.title.value,
          image: form.image.value,
          date: form.date.value,
          author: form.author.value,
          subject_id:form.subject_id.value,
          topic_id: form.topic_id.value,
          content: editorInstance.getData(),
          views:0,
          status:"status"
        }
        PostModel.addPost(data);
      })
  } //showFormAddPost

  static async showFormEditPost(id){
      document.querySelector("main").innerHTML=`
        <h2> &#10133; Sửa bài viết <a class="addpost" href="admin-posts.html">Quản trị post</a></h2>
        <form class="formaddpost" id="formeditpost"> 
          <div>Tiêu đề <input type="text" name="title" ></div>
          <div>Hình ảnh <input type="text" name="image"></div>
          <div>Ngày <input type="date" name="date"></div>
          <div>Tác giả <input type="text" name="author"></div>
          <div>Môn học <select name="subject_id" id="subject_id"></select> </div>
          <div>Chủ đề <select name="topic_id" id="topic_id"></select></div>
          <div class="noidung"> Nội dung <textarea name="content" id="content"></textarea> </div>
          <div class="button"> <button type="button" class="nut" >Cập nhật bài viết</button> </div> 
        </form>
      `;

      //khởi tạo editor 
      let editorInstance;
      ClassicEditor.create(document.querySelector('#content')).then(editor=>{editorInstance=editor;})

      //lấy chi tiết 1 post và hiện ra
      const [key, post] = await PostModel.get1PostForAdmin(id);

      //hiện selectbox subject
      const subjects = await SubjectModel.getAll();
      const subject_html= subjects.map(s=>`<option value="${s.id}">${s.name}</option>`).join('');
      document.querySelector("#subject_id").innerHTML= subject_html;
      document.querySelector("#subject_id").value= post.subject_id;

      //hiện selectbox topic
      const topics = await TopicModel.getTopicsInSubject(post.subject_id)
      const topic_html= topics.map(tp=>`<option value="${tp.id}">${tp.name}</option>`).join('');
      document.querySelector("#topic_id").innerHTML= topic_html;
      document.querySelector("#topic_id").value= post.topic_id

      //hiện các giá trị thông thường: title, image, date...
      const form = document.querySelector("#formeditpost");
      form.title.value = post.title;
      form.image.value = post.image;
      form.date.value = post.date;
      form.author.value = post.author;
      editorInstance.setData(post.content); 

      //gán sự kiện change cho subject để hiện 
      document.querySelector("#subject_id").onchange= async function(){
        const subject_id = this.value
        const topics = await TopicModel.getTopicsInSubject(subject_id)
        const topic_html= topics.map(tp=>`<option value="${tp.id}">${tp.name}</option>`).join('');
        document.querySelector("#topic_id").innerHTML= topic_html;
      }

      //gắn sự kiện click cho nút cập nhật
      document.querySelector("#formeditpost .nut").addEventListener("click", async function(e){
        e.preventDefault();
        const form = document.querySelector("#formeditpost");
        const data = {
          id:post.id, 
          title : form.title.value,
          image: form.image.value,
          date: form.date.value,
          author: form.author.value,
          subject_id:form.subject_id.value,
          topic_id: form.topic_id.value,
          content: editorInstance.getData(),
          views: post.views, //giữ nguyên số lần views cho post
          status:post.status //giữ nguyên status cho post
        }
        await PostModel.updatePost(key, data);
        document.location="admin-posts.html"
      })
  } //showFormEditPost

} //class
