import request from "../utils/request";


// //更新头像
// export function uploadHeadImage(file) {
//   const formData = new FormData();
//   formData.append('file', file);
//   return request.post('/upload/upImage', formData);
// }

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
// 获取日志信息以及网站数据
export function getLogInfo({ pn, size }) {
  return request({
    url: `/admin/getLog/${pn}/${size}`,
    method: "get",
  });
}
// 获取歌手歌曲数据（展示在歌手登录的首页）
export function getSingerMusic() {
  return request({
    url: "/singer/getMess",
    method: "get",
  });
}