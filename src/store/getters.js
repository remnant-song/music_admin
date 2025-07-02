const getters = {
      unReadMsgNum: (state) => state.message.unReadMsgNum,

      logList: (state) => state.app.logList || [],
      monitorData: (state) => state.app.monitorData || {},
      singerMusicMessage: (state) => state.app.singerMusicMessage || [],
};
export default getters;