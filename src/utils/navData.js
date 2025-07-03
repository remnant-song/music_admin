export default [
{
    path: "/",
    name: "Home",
    component: () => import("@/views/Home"),
    title: "首页",
    icon: "el-icon-s-home",
  },
{
    path: "/manage",
    name: "manage",
    component: () => import("@/views/Manage/index.vue"),
    title: "管理中心",
    icon: "el-icon-s-help",
    children: [
      {
        path: "/userMange",
        name: "userMange",
        component: () => import("@/views/Manage/components/userManage.vue"),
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
];