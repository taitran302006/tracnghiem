// MonhocModel.js
export default class MonhoctModel {
    static  async getMonhoc() {
        const url="https://tracnghiemfal2025-default-rtdb.asia-southeast1.firebasedatabase.app/subject.json";
        const response = await fetch(url);
        return await response.json();
    }
    
}
