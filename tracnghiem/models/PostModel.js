//models/PostModel.js
import { BASE_URL } from "../config.js";
import Post from "./Post.js";

export default class PostModel {
  static async getAll() {
    const res = await fetch(`${BASE_URL}/post.json`); 
    const data = await res.json();
    console.log("data=", data)
    const data_rows = Object.values(data)
    return data_rows.map( (item, index) =>  { 
      if (item!==null) return new Post(item) 
    })
  }
  static async get1Post(id) {
    const res = await fetch(`${BASE_URL}post.json?orderBy="id"&equalTo=${id}`);
    const data = await res.json();
    const postArr = Object.values(data); 
    const post = postArr.length > 0 ? postArr[0] : null;
    return new Post(post); 
  }

  static async getActivePosts() {
    const posts = await this.getAll();
    return posts.filter(p => p.status === "active");
  }


  static async layidMax() {
    const res = await fetch(`${BASE_URL}/post.json` );
    const data = await res.json();
    if (!data) return 1; // Nếu chưa có bài nào thì bắt đầu từ 1

    // Lấy tất cả giá trị id trong các bài
    const ids = Object.values(data).map( post => Number(post?.id) || 0);
    const maxId = Math.max(...ids);
    return maxId + 1; // ID mới = maxId + 
  }

  static async addPost(data){
    data.id = await PostModel.layidMax();
    console.log("data=", data)
    const res = await fetch(`${BASE_URL}/post.json`,{
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    console.log(res, result);
  }


  static async getForAdmin() {
    const res = await fetch(`${BASE_URL}/post.json`);
    const data = await res.json();
    return data; 
    /*   {
          "-Nabc123": { "title": "Bài 1", "content": "..." },
          "-Ndef456": { "title": "Bài 2", "content": "..." }
        }
    */
  }
  static async xoa1Post(key) {
    try {
      if (confirm("Xóa thật không")==false) return;
      const res = await fetch(`${BASE_URL}post/${key}.json`,{ method:"DELETE"} );
      if (!res.ok) throw new Error(`Lỗi xóa post: ${res.status}`);
      document.location.reload();
    } catch (err) { 
      console.log(err);
    }
  }

  static async addPost(data){
    data.id = await PostModel.layidMax();
    const res = await fetch(`${BASE_URL}/post.json`,{
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    document.location="admin-posts.html"
  }

  static async layidMax() {
    const res = await fetch(`${BASE_URL}/post.json` );
    const data = await res.json();
    if (!data) return 1; // Nếu chưa có bài nào thì bắt đầu từ 1

    // Lấy tất cả giá trị id trong các bài
    const ids = Object.values(data).map( post => Number(post?.id) || 0);
    const maxId = Math.max(...ids);
    return maxId + 1; // ID mới = maxId + 
  }

  static async get1PostForAdmin(id) {
  const res = await fetch(`${BASE_URL}post.json?orderBy="id"&equalTo=${id}`);
  const data = await res.json();
  console.log("data=", data) ; // { 10: { title:'aa', image:'aaa'}  }
  const [ [key, post] ] = Object.entries(data); 
  return [key, new Post(post)];
}
static async updatePost(key, data){
    const res = await fetch(`${BASE_URL}/post/${key}.json`,{
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    return result
}

}  //class
