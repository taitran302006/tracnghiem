// js/Models/SubjectModel.js
import { BASE_URL } from "../config.js";
import Subject from "./Subject.js";

export default class SubjectModel {
  static async getAll() {
    const res = await fetch(`${BASE_URL}subject.json`);
    const data = await res.json();
    console.log("data1=", data);
    const data_rows =  Object.values(data);
    return data_rows.map(item => new Subject(item)); // Trả về array of Subject
  }

  static async getActiveSubjects() {
    const subjects = await this.getAll();
    return subjects.filter(p => p.status === "active");
  }
  static async getForAdmin() {
    const res = await fetch(`${BASE_URL}/subject.json`);
    const data = await res.json();
    return data; 
    /*   {
          "-Nabc123": { "name": "Môn 1", "icon": "..." },
          "-Ndef456": { "name": "Môn 2", "icon": "..." }
        }
    */
  } //getForAdmin

  static async xoa1Subject(key) {
    try {
      if (confirm("Xóa thật không")==false) return;
      const res = await fetch(`${BASE_URL}subject/${key}.json`,{ method:"DELETE"} );
      if (!res.ok) throw new Error(`Lỗi xóa subject: ${res.status}`);
      document.location.reload();
    } catch (err) { 
      console.log(err);
    }
  }//xoa1Subject

  static async addSubject(data){
      data.id = await SubjectModel.layidMax();

      const res = await fetch(`${BASE_URL}/subject.json`,{
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      document.location="admin-subjects.html"
  }

  static async layidMax() {
    const res = await fetch(`${BASE_URL}/subject.json` );
    const data = await res.json();
    if (!data) return 1; // Nếu chưa có bài nào thì bắt đầu từ 1

    // Lấy tất cả giá trị id trong các bài
    const ids = Object.values(data).map( subject => Number(subject?.id) || 0);
    const maxId = Math.max(...ids); 
    return maxId + 1; // ID mới = maxId + 
  }

  static async get1SubjectForAdmin(id) {
    const res = await fetch(`${BASE_URL}subject.json?orderBy="id"&equalTo=${id}`);
    const data = await res.json();
    console.log("data=", data) ; // { 10: { name:'aa', icon:'fas'}  }
    const [ [key, subject] ] = Object.entries(data); 
    return [key, new Subject(subject)];
  }
  static async updateSubject(key, data){
      const res = await fetch(`${BASE_URL}/subject/${key}.json`,{
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      return result
  }


} //class
