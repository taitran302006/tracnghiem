//controllers/SubjectController.js
import SubjectModel from "../models/SubjectModel.js";
import SubjectCardView from "../views/SubjectCardView.js";
import SubjectAdminCardView from "../views/SubjectAdminCardView.js";

export default class SubjectController {
  static async showSubjects() {
    const subjects = await SubjectModel.getAll();
    const container = document.getElementById("cacmonhoc");
    const code_html = subjects.map( s => SubjectCardView(s)).join('');
    container.innerHTML=`
      <h2>&#128218; Danh sách các môn</h2>
      <div class="cards">${code_html} </div>
    `;
  }//showSubject

  static async showAdminSubjects() {
      const data = await SubjectModel.getForAdmin();
      /* {
            "-Nabc123": { "name": "Môn 1", "icon": "..." },
            "-Ndef456": { "name": "Môn 2", "icon": "..." }
          }
      */
      const main = document.querySelector("main");
      let code_html =` <div class="subject">
                        <h3> ID </h3>
                        <h3> TÊN MÔN HỌC</a> </h3>
                        <h3> THỨ TỰ </h3>
                        <h3> TRẠNG THÁI </h3>
                        <h3> SỬA XÓA </h3>
                      </div>`
      Object.entries(data).map(([key, subject])=>code_html+=SubjectAdminCardView(key,subject))

      main.innerHTML=`
      <section id="subjects">
        <h2>
          &#128218; Quản trị môn học
          <a class="addsubject" href="admin-subject-add.html">Thêm môn học </a>
        </h2>
        <div class="subjects">${code_html} </div>
        </section>
      `;

      //gán sự kiện click cho tất cả các nút xóa
      document.querySelectorAll(".btn-xoa").forEach( button => {
          button.addEventListener("click", (e) => {
              const key = e.target.getAttribute('data-key');
              SubjectModel.xoa1Subject(key);
          })
      })
  } //showAdminSubject

  static async showFormAddSubject(){
    document.querySelector("main").innerHTML=`
    <section id="sectionaddsubject">
      <h2> &#10133; Thêm môn học 
          <a class="addsubject" href="admin-subjects.html">Quản trị subject </a>
      </h2>
      <form class="formaddsubject" id="formaddsubject"> 
        <div>Tên môn học <input type="text" name="name"></div>
        <div>Icon (awesome) <input type="text" name="icon"></div>
        <div>Thứ tự <input type="number" name="order"></div>
        <div>Trạng thái <input type="text" name="status"></div>
        <div> Mô tả <textarea name="description" id="description"></textarea> </div>
        <div class="button"> <button type="button" class="nut" >Thêm môn học</button> </div>
      </form>
    </section>`;

    //khởi tạo editor 
    let editorInstance;
    ClassicEditor.create(document.querySelector('#description'))
    .then( editor => { editorInstance = editor;})

    document.querySelector(".formaddsubject .nut").addEventListener("click", function(e){
      e.preventDefault();
      const form = document.querySelector("#formaddsubject");
      const data = {
        id:-1, 
        name : form.name.value,
        icon: form.icon.value,
        order: form.order.value,
        status: form.status.value,
        description: editorInstance.getData(),
      }
      SubjectModel.addSubject(data);
    })
  } //showFormAddSubject

  static async showFormEditSubject(id){
    document.querySelector("main").innerHTML=`
      <section id="sectionaddsubject">
      <h2> &#10133; Sửa môn học 
          <a class="addsubject" href="admin-subjects.html">Quản trị môn học </a>
      </h2>
      <form class="formaddsubject" id="formeditsubject"> 
        <div>Tên môn học <input type="text" name="name"></div>
        <div>Icon (awesome) <input type="text" name="icon"></div>
        <div>Thứ tự <input type="number" name="order"></div>
        <div>Trạng thái <input type="text" name="status"></div>
        <div> Mô tả <textarea name="description" id="description"></textarea> </div>
        <div class="button"> <button type="button" class="nut" >Cập nhật môn</button> </div>
      </form>
      </section>
    `;

    //khởi tạo editor 
    let editorInstance;
    ClassicEditor.create(document.querySelector('#description'))
    .then(editor=>{editorInstance=editor;})

    //lấy chi tiết 1 subject và hiện ra
    const [key, subject] = await SubjectModel.get1SubjectForAdmin(id);

    //hiện các giá trị thông thường: title, image, date...
    const form = document.querySelector("#formeditsubject");
    form.name.value = subject.name;
    form.icon.value = subject.icon;
    form.order.value = subject.order;
    form.status.value = subject.status;
    editorInstance.setData(subject.description);  

    document.querySelector("#formeditsubject .nut").addEventListener("click", function(e){
      e.preventDefault();
      const form = document.querySelector("#formeditsubject");
      const data = {
        id: subject.id, 
        name : form.name.value,
        icon: form.icon.value,
        order: form.order.value,
        status: form.status.value,
        description: editorInstance.getData(),
      }
      SubjectModel.updateSubject(key, data);
      document.location="admin-subjects.html"
    })
  } //showFormEditSubject

  
} //class
