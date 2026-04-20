//models/UserModel.js
import { BASE_URL } from "../config.js";

export default class UserModel {
  static async getAll() {
    const res = await fetch(`${BASE_URL}/User.json`);
    const data = await res.json();
    return data ? Object.values(data) : []; 
  }

  static async getActiveUsers() {
    const Users = await this.getAll();
    return Users.filter(p => p.status === "active");
  }
  
  static async login(email, password){
    const res =  await fetch(`${BASE_URL}/user.json?orderBy="email"&equalTo="${email}"`);
    const data = await res.json() ;  //  {  1=> {}  }
    if (!data || Object.keys(data).length === 0) return 1;
    const [[key, user]] = Object.entries(data); 
    if (user.password!=password) return 2
    return user
  }
} //class
