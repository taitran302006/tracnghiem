// models/Question.js
export default class Question {
  constructor({id,subject_id,topic_id,content,type,options,correct,order,level,status}){
    this.id = id;
    this.subject_id = subject_id;
    this.topic_id = topic_id;
    this.content = content;
    this.type = type || "radio";
    this.options = options || []; // ['Phương án 1', 'Phương án 2']
    this.correct = correct || [];
    this.order = order || 0;
    this.level = level || "easy"
    this.status = status || "active"
  }
} //class

