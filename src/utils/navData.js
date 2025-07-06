export default [
{
    path: "/",
    name: "Home",
    component: () => import("@/views/Home"),
    title: "首页",
    icon: "el-icon-s-home",
    show: "all"
  },
{
    path: "/manage",
    name: "manage",
    component: () => import("@/views/Manage/index.vue"),
    title: "管理中心",
    icon: "el-icon-s-help",
    show: "admin",
    children: [
      {
        path: "/userMange",
        name: "userMange",
        component: () => import("@/views/Manage/components/userManage.vue"),
        meta:{ requireRole : "admin" },
        title: "用户管理",
        icon: "el-icon-user-solid",
        show: "admin",
      },
    ],
  },
  {
        path: "/songManege",
        name: "songManege",
        component: () => import("@/views/Manage/components/songManage.vue"),
        title: "歌曲管理",
        icon: "el-icon-headset",
        show: "all",
      },
  {
        path: "/publicMusic",
        name: "publicMusic",
        component: () => import("@/views/Manage/components/publicMusic.vue"),
        title: "发布歌曲",
        icon: "el-icon-mic",
        show: "singer",
      },

  {
    path: "/message",
    name: "message",
    component: () => import("@/views/Message/index.vue"),
    title: "消息中心",
    icon: "el-icon-s-order",
    children: [
      {
        path: "/publicInfo",
        name: "publicInfo",
        component: () => import("@/views/Message/components/publicInfo.vue"),
        title: "发布消息",
        icon: "el-icon-s-promotion",
        show: "admin",
      },
      {
        path: "/messageNotice",
        name: "messageNotice",
        component: () => import("@/views/Message/components/messageNotice.vue"),
        title: "消息通知",
        icon: "el-icon-message-solid",
        show: "all",
      },
    ],
  },

   {
    path: "/setting",
    name: "setting",
    component: () => import("@/views/Setting/index.vue"),
    title: "基本设置",
    icon: "el-icon-s-tools",
    children: [
      {
        path: "/personalSetting",
        name: "personalSetting",
        component: () =>
          import("@/views/Setting/components/personalSetting.vue"),
        title: "个人设置",
        icon: "el-icon-s-shop",
        show: "all",
      },
      {
        path: "/safeSetting",
        name: "safeSetting",
        component: () => import("@/views/Setting/components/safeSetting.vue"),
        title: "安全设置",
        icon: "el-icon-warning",
        show: "all",
      },
    ],
  },
  
];