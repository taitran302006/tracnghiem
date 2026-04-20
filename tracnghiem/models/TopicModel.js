//models/TopicModel.js
import { BASE_URL } from "../config.js";

export default class TopicModel {
  static async getAll() { //lấy tất cả topic
    const res = await fetch(`${BASE_URL}/Topic.json`);
    const data = await res.json();
    return data ? Object.values(data) : []; 
  }

  static async getActiveTopics() {
    const Topics = await this.getAll();
    return Topics.filter(p => p.status === "active");
  }

  static async getTopicsInSubject(subject_id) { //lấy tất cả topic trong 1 môn học
    const res = await fetch(`${BASE_URL}/topic.json?orderBy="subject_id"&equalTo=${subject_id}`)
    const data = await res.json();
    return data ? Object.values(data) : []; 
  }
} //class
