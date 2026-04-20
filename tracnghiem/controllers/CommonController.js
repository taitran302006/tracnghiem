//controllers/CommonController.js
import UserModel from "../models/UserModel.js";

export default class CommonController {
  static showMenu(){
    document.querySelector("header nav.menu").innerHTML= `
    <ul>
        <li><a href="index.html">&#8962; Trang chủ</a></li>
        <li><a href="subjects.html">&#128218; Các môn học</a></li>
        <li><a href="tests.html">&#9989; Các bài test</a></li>
        <li><a href="posts.html">&#128240; Bài viết </a></li>
        <li><a href="introduce.html">&#8505; Giới thiệu</a></li>
        <li><a href="contact.html">&#9993; Liên hệ</a></li>
    </ul>`
  }//showMenu
  static showUserInfo = () =>{
    const fullName=  sessionStorage.getItem("fullName")
    const email =  sessionStorage.getItem("email")

    const userInfo = document.querySelector(".user-info")
    if (fullName) 
    userInfo.innerHTML=`
        Chào ${fullName} | 
        <a href="changepass.html">&#9998; Đổi mật khẩu</a> | 
        <a href="logout.html">&#128273; Thoát</a>`
    else
    userInfo.innerHTML=`
        Chào quý khách | 
        <a href="register.html">&#9998; Đăng ký</a> | 
        <a href="login.html">&#128273; Đăng nhập</a>
    `
  } //showUserInfo
  static showFooter = () =>{
    const footer = document.querySelector("footer") 
    footer.innerHTML=`
      <p>Website Trắc nghiệm kiến thức – công cụ học tập và rèn luyện dành cho sinh viên IT</p>
      <span>Email: admin@tracnghiem.com. Phone: 0918123 456 . </span>`
  }//showFooter

  static async login(e) {
      let email = document.querySelector("#email").value
      let password = document.querySelector("#password").value
      let thongbao = document.querySelector("#thongbao")

      let kq = await UserModel.login(email, password)
      if (kq==1) thongbao.innerHTML= "Email không tồn tại"
      else if (kq==2) thongbao.innerHTML= "Mật khẩu không đúng"
      else {
          //Đăng nhập thành công
          const fullName = kq.fullName;
          sessionStorage.setItem("fullName", fullName)
          sessionStorage.setItem("email", email)
          document.location="index.html"
      }
  }//login

static showAdminInfo = () =>{
  const fullName=  sessionStorage.getItem("fullName")
  const email =  sessionStorage.getItem("email")
  const userInfo = document.querySelector(".user-info")
  if (!fullName) { document.location="login.html";  return} 
  userInfo.innerHTML=`
    Chào ${fullName} | 
    <a href="changepass.html">&#9998; Đổi mật khẩu</a> | 
    <a href="logout.html">&#128273; Thoát</a>
  `
} //showAdminInfo
static showAdminMenu(){
 document.querySelector("nav.menu").innerHTML= `
    <ul>
        <li><a href="index.html">&#8962; Trang chủ</a></li>
        <li><a href="admin-subjects.html">&#128218; Quản trị subject</a></li>
        <li><a href="admin-tests.html">&#9989; Quản trị test</a></li>
        <li><a href="admin-posts.html">&#128240; Quản trị post </a></li>
        <li><a href="admin-question.html">&#10067; Quản trị question</a></li>
        <li><a href="admin-topic.html">&#128278; Quản trị topic</a></li>
    </ul>
    `
} //showAdminMenu

} //class
