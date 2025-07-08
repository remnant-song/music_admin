
import { Message } from "element-ui";
import { toRegister,toLogin,getLogInfo,getSingerMusic} from "@/api/app";  // 根据文件路径修改


const state = {
    logList: [], // 日志信息
    monitorData: {}, //  监控数据

    singerMusicMessage: [], //获取歌手歌曲数据（展示在歌手登录的首页）
    //  headImage: ''
     

};
const mutations = {
    // 日志信息
  SET_LOG_LIST(state, payload) {
    state.logList = payload;
  },
  // 监控数据
  SET_MONITOR_DATA(state, payload) {
    state.monitorData = payload;
  },
   // 获取歌手歌曲数据（展示在歌手登录的首页）
  SET_SINGER_MUSIC_MESSAGE(state, payload) {
    state.singerMusicMessage = payload;
  },
  //  SET_HEAD_IMAGE(state, image) { 
  //   state.headImage = image;
  // }

};
const actions = {

// async uploadHeadImage({ commit }, file) {
//       try {
//         const res = await uploadHeadImage(file);
//         if (res.code === '20') {
//           commit('SET_HEAD_IMAGE', res.data.url); // 假设返回的是图片地址
//           Message.success("头像上传成功");
//         } else {
//           Message.error(res.message || "上传失败");
//         }
//       } catch (e) {
//         console.error(e);
//         Message.error("上传失败");
//       }
//     },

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
          reject(new Error(res.message || "注册失败"));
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
        reject(new Error("权限不足"));  // ✅ 传入错误信息
      } else {
        Message({
          type: "error",
          message: res.message || "登录失败",
        });
        reject(new Error(res.message || "登录失败"));  // ✅ 传入错误信息
      }
    }).catch((err) => {
      console.error("登录请求异常", err);
      Message.error(err.message || "请求失败");
      reject(err);  // ✅ 转发异常
    });
  });
},

   // 获取日志信息以及网站数据
  getLogInfo({ commit }, pn, size) {
    getLogInfo(pn, size).then((res) => {
      commit("SET_LOG_LIST", res.data.logs);
      commit("SET_MONITOR_DATA", res.data);
    });
  },
    // 获取歌手歌曲数据（展示在歌手登录的首页）
  getSingerMusic({ commit }) {
    getSingerMusic().then((res) => {
      commit("SET_SINGER_MUSIC_MESSAGE", res.data.musicList);
    });
  },

};
export default {
  namespaced: true,
  state,
  mutations,
  actions,
};