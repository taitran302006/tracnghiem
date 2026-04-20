// models/Topic.js
export default class Topic {
  constructor({ id, subject_id, name, description, order, icon, status }) {
    this.id = id;
    this.subject_id = subject_id; // Thuộc về môn học nào
    this.name = name;
    this.description = description || '';
    this.order = order;
    this.icon = icon;
    this.status = status || "active";
  }
} //class

