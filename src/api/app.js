import request from "../utils/request";

// 注册
export function toRegister(email, phone, password, role) {
  return request({
    url: "/login/register",
    method: "POST",
    data: { email, phone, password, role },
  });
}
// 登录
export function toLogin(loginInfo) {
  return request({
    url: "/login/login",
    method: "POST",
    data: loginInfo,
  });
}