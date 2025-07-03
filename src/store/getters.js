const getters = {
      unReadMsgNum: (state) => state.message.unReadMsgNum,

      logList: (state) => state.app.logList || [],
      monitorData: (state) => state.app.monitorData || {},
      singerMusicMessage: (state) => state.app.singerMusicMessage || [],
      userManageData: (state) => state.manage.userManageData || [],
      userManageTotal: (state) => state.manage.userManageTotal,
      adminMusicManageData: (state) => state.manage.adminMusicManageData || [],
      adminMusicManageTotal: (state) => state.manage.adminMusicManageTotal,
      singerMusicManageData: (state) => state.manage.singerMusicManageData || [],
      singerMusicManageTotal: (state) => state.manage.singerMusicManageTotal,
      allMessage: (state) => state.message.allMessage || [],
};
export default getters;