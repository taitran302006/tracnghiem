// models/Test.js
export default class Test {
  constructor({ id, title, description, subject_id, topic_arr,questions_id, 
    totalQuestions, duration, startDate, endDate, status, hot, 
    createdBy,  createdAt, updatedAt, questions_arr }) {
    this.id = id;
    this.title = title;
    this.description = description || '';
    this.subject_id = subject_id;
    this.topic_arr = topic_arr || [];
    this.questions_id = questions_id || [];
    this.totalQuestions = totalQuestions || 0
    this.duration = duration || 0; // tính bằng giây
    this.startDate = startDate ;
    this.endDate = endDate ;
    this.status = status || "published" ;
    this.hot = hot || false ;
    this.createdBy = createdBy || 'admin' ;
    this.createdAt = createdAt || new Date().toISOString();
    this.updatedAt = updatedAt || new Date().toISOString();
    this.questions_arr = questions_arr || [];
  }
} //class
