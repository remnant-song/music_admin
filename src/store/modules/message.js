import { Message } from "element-ui";
import {modifyAllRead,getUnReadMsgNum} from "../../api/message"
const state = {
    unReadMsgNum: 0, // 未读消息条数
};
const mutations = {
    SET_UNREAD_MSG_NUM(state, payload) {
        state.unReadMsgNum = payload;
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


};
export default {
  namespaced: true,
  state,
  mutations,
  actions,
};