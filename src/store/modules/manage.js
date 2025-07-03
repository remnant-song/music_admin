import { Message } from "element-ui";
import {getMusicManageData,getUserManageData,freezeUser,unfreezeUser,
  deleteMusic,getSingerMusicManageData,editMusic,addMusic} from "../../api/manage"

const state = {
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

   
};
const actions = {
      // 获取歌曲管理表格数据（管理员登录）
  getMusicManageData({ commit }, { pn, size, keyword }) {
    getMusicManageData(pn, size, keyword).then((res) => {
      commit("SET_MUSIC_MANAGE_DATA", res.data.page.records);
      commit("SET_MTOTAL", res.data.page.total);
    });
  },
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
  // 获取歌曲管理表格数据（歌手登录）
  getSingerMusicManageData({ commit }, { pn, size, keyword }) {
    getSingerMusicManageData(pn, size, keyword).then((res) => {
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