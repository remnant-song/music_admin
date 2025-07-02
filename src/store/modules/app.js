
import { Message } from "element-ui";

const state = {

};
const mutations = {

};
const actions = {

      // 注册
  register({ _ }, registerForm) {
    return new Promise((resolve, reject) => {
      toRegister(
        registerForm.email,
        registerForm.phone,
        registerForm.password,
        registerForm.role
      ).then((res) => {
        if (res.code == "20") {
          Message({
            type: "success",
            message: "注册成功！请查看邮箱并激活账号！",
          });
          resolve();
        } else if (res.code == "50") {
          Message({
            type: "error",
            message: res.message,
          });
          reject();
        }
      });
    });
  },
   login({ _ }, loginInfo) {
    return new Promise((resolve, reject) => {
      toLogin(loginInfo).then((res) => {
        if (res.code == "20" && res.data.user.role != 2) {
          Message({
            type: "success",
            message: "登录成功",
          });
          localStorage.setItem("userInfo", JSON.stringify(res.data.user));
          localStorage.setItem("token", res.data.token);
          resolve();
        } else if (res.code == "20" && res.data.user.role == 2) {
          Message({
            type: "error",
            message: "权限不足",
          });

          reject();
        } else {
          Message({
            type: "error",
            message: res.message,
          });

          reject();
        }
      });
    });
  },

};
export default {
  namespaced: true,
  state,
  mutations,
  actions,
};