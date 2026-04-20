// models/User.js
export default class User {
  constructor({ fullName, email, password, role, avatar, status, createdAt }) {
    this.fullName = fullName;
    this.email = email; // Thuộc về môn học nào
    this.password = password;
    this.role = role;
    this.avatar = avatar;
    this.status = status;
    this.createdAt = createdAt;
  }
} //class
