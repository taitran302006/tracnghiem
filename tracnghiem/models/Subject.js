// models/Subject.js
export default class Subject {
  constructor({ id, name, description, order, icon, status, createdAt }) {
    this.id = id;
    this.name = name;
    this.description = description || '';
    this.order = order || 0;
    this.icon = icon || '';
    this.status = status || '';
    this.createdAt = createdAt || new Date().toISOString();
  }

} //class

