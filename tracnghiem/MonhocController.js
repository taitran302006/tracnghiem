import MonhocModel from "./MonhocModel.js";
import MonhocCardView from "./MonhocCardView.js";

export default class MonhocController {
  static async layMonhoc() {
    
    const data = await MonhocModel.getMonhoc();
    for (let key in data) MonhocCardView.render(data[key]);
  }
}

