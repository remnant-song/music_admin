import { Message } from "element-ui";
import {modifyAllRead,getUnReadMsgNum,publicInfo,getAllMessage} from "../../api/message"
const state = {
    unReadMsgNum: 0, // 未读消息条数
    allMessage: [], // 所有消息通知
};
const mutations = {
    SET_UNREAD_MSG_NUM(state, payload) {
        state.unReadMsgNum = payload;
      },
     SET_ALL_MESSAGE(state, payload) {
        state.allMessage = payload;
      },
};
const actions = {
  // 获取未读消息条数
  gainUnReadMsgNum({ commit }) {
    getUnReadMsgNum().then((res) => {
      commit("SET_UNREAD_MSG_NUM", res.data.unReadMsg);
    });
  },

  // 修改消息通知为全部已读状态
  modifyAllMsgRead({ state }) {
    modifyAllRead().then(() => {
      state.unReadMsgNum = 0;
    });
  },
    // 发布消息
  publicInfo({ _ }, { title, message, togroup, towhose }) {
    publicInfo(title, message, togroup, towhose).then((res) => {
      if (res.code == "20") {
        Message({
          type: "success",
          message: res.message,
        });
      } else if (res.code == "50") {
        Message({
          type: "error",
          message: res.message,
        });
      }
    });
  },
  // 获取所有消息
  gainAllMessage({ commit }) {
    getAllMessage().then((res) => {
      commit("SET_ALL_MESSAGE", res.data.msg);
    });
  },


};
export default {
  namespaced: true,
  state,
  mutations,
  actions,
};