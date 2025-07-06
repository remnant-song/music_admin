import { Message } from "element-ui";
import {getMusicManageData,getUserManageData,freezeUser,unfreezeUser,
  deleteMusic,getSingerMusicManageData,editMusic,addMusic,freezeMusic,unfreezeMusic} from "../../api/manage"

const state = {

    userManageData: [],
    userManageTotal: 0,

    adminMusicManageData: [], // 歌曲管理表格数据（管理员登录）
    adminMusicManageTotal: 0,
    singerMusicManageData: [], // 歌曲管理表格数据（歌手登录）
    singerMusicManageTotal: 0,
};
const mutations = {
  //admin
     SET_MUSIC_MANAGE_DATA(state, payload) {
    state.adminMusicManageData = payload;
  },
  SET_MTOTAL(state, payload) {
    state.adminMusicManageTotal = payload;
  },
   //singer
  SET_SINGER_MUSIC_MANAGE_DATA(state, payload) {
    state.singerMusicManageData = payload;
  },
  SET_SINGER_MTOTAL(state, payload) {
    state.singerMusicManageTotal = payload;
  },

  SET_USER_MANAGE_DATA(state, payload) {
  state.userManageData = payload;
},
SET_USER_MANAGE_TOTAL(state, payload) {
  state.userManageTotal = payload;
},

   
};
const actions = {

  // 用户管理数据（管理员）
getUserManageData({ commit }, { pn, size, keyword }) {
  getUserManageData(pn, size, keyword)
    .then((res) => {
      if (res && res.success && res.data && res.data.page) {
        commit("SET_USER_MANAGE_DATA", res.data.page.records);
        commit("SET_USER_MANAGE_TOTAL", res.data.page.total);
      } else {
        console.warn("用户管理数据获取失败:", res.message || "未知错误");
        commit("SET_USER_MANAGE_DATA", []);
        commit("SET_USER_MANAGE_TOTAL", 0);
      }
    })
    .catch((err) => {
      console.error("用户管理数据请求出错:", err);
      commit("SET_USER_MANAGE_DATA", []);
      commit("SET_USER_MANAGE_TOTAL", 0);
    });
},

      // 获取歌曲管理表格数据（管理员登录）
  getMusicManageData({ commit }, { pn, size, keyword }) {
    getMusicManageData(pn, size, keyword).then((res) => {
      commit("SET_MUSIC_MANAGE_DATA", res.data.page.records);
      commit("SET_MTOTAL", res.data.page.total);
    });
  },

//   getMusicManageData({ commit }, { pn, size, keyword }) {
//   getMusicManageData(pn, size, keyword).then((res) => {
//     console.log("接口返回数据", res);
//     if (res && res.data && res.data.page) {
//       commit("SET_MUSIC_MANAGE_DATA", res.data.page.records);
//       commit("SET_MTOTAL", res.data.page.total);
//     } else {
//       console.warn("接口返回的数据结构不符合预期");
//       commit("SET_MUSIC_MANAGE_DATA", []);
//       commit("SET_MTOTAL", 0);
//     }
//   }).catch(err => {
//     console.error("请求失败", err);
//     commit("SET_MUSIC_MANAGE_DATA", []);
//     commit("SET_MTOTAL", 0);
//   });
// },

  // 冻结歌曲
  freezeMusic({ _ }, id) {
    freezeMusic(id).then((res) => {
      if (res.code == "20") {
        Message({
          type: "success",
          message: res.message,
        });
      }
    });
  },
  // 解冻歌曲
  unfreezeMusic({ _ }, id) {
    unfreezeMusic(id).then((res) => {
      if (res.code == "20") {
        Message({
          type: "success",
          message: res.message,
        });
      }
    });
  },
  // 冻结用户
freezeUser({ _ }, id) {
  return freezeUser(id)
    .then((res) => {
      if (res.code === "20") {
        Message.success(res.message);
      } else {
        Message.warning(res.message || "冻结失败");
      }
    })
    .catch((err) => {
      console.error("冻结用户出错:", err);
      Message.error("请求失败，服务器异常");
    });
},

// 解冻用户
unfreezeUser({ _ }, id) {
  return unfreezeUser(id)
    .then((res) => {
      if (res.code === "20") {
        Message.success(res.message);
      } else {
        Message.warning(res.message || "解冻失败");
      }
    })
    .catch((err) => {
      console.error("解冻用户出错:", err);
      Message.error("请求失败，服务器异常");
    });
},

  // 获取歌曲管理表格数据（歌手登录）
  getSingerMusicManageData({ commit }, { pn, size, keyword }) {
    return getSingerMusicManageData(pn, size, keyword).then((res) => {
      commit("SET_SINGER_MUSIC_MANAGE_DATA", res.data.page.records);
      commit("SET_SINGER_MTOTAL", res.data.page.total);
    });
  },
   // 删除歌曲
  deleteMusic({ _ }, musicId) {
    deleteMusic(musicId).then((res) => {
      if (res.code == "20") {
        Message({
          type: "success",
          message: res.message,
        });
      }
    });
  },
  // 修改歌曲信息
  editMusic(
    { _ },
    musicId,
    musicName,
    musicFile,
    isLock,
    bgImg,
    lyricFile,
    timeLength,
    tagList
  ) {
    editMusic(
      musicId,
      musicName,
      musicFile,
      isLock,
      bgImg,
      lyricFile,
      timeLength,
      tagList
    ).then((res) => {
      if (res.code == "20") {
        Message({
          type: "success",
          message: res.message,
        });
      }
    });
  },
    // 添加歌曲
  addMusic(
    { _ },
    musicName,
    musicFile,
    isLock,
    bgImg,
    lyricFile,
    timeLength,
    tagList
  ) {
    addMusic(
      musicName,
      musicFile,
      isLock,
      bgImg,
      lyricFile,
      timeLength,
      tagList
    ).then((res) => {
      if (res.code == "20") {
        Message({
          type: "success",
          message: res.message,
        });
      }
    });
  },


};
export default {
  namespaced: true,
  state,
  mutations,
  actions,
};