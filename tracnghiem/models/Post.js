// models/Post.js
export default class Post {
  constructor({id,title,content,date,image,status,subject_id,topic_id,author, views}) {
    this.id = id;
    this.title = title;
    this.content = content || '';
    this.date = date ;
    this.image = image || '';
    this.status = status || 'active';
    this.subject_id = subject_id;
    this.topic_id = topic_id;
    this.author = author;
    this.views = views;
  }
} //class
