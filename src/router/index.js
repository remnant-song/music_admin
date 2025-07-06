import Vue from "vue";
import VueRouter from "vue-router";
import Main from "../views/Main.vue";
import navData from "@/utils/navData";


Vue.use(VueRouter);

// 解决 vue-router 在 3.x 中重复点击导航报错的问题
const originalPush = VueRouter.prototype.push;
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch((err) => err);
};

// 递归生成子路由
function pushChildren(children) {
  const childroute = [];
  children.forEach((item) => {
    childroute.push({
      path: item.path,
      name: item.name,
      component: item.component,
      meta: item.meta || {}, // 保留 meta 信息
    });
  });
  return childroute;
}

// 从 navData 构建菜单路由
let menu = [];
navData.forEach((item) => {
  menu.push({
    path: item.path,
    name: item.name,
    component: item.component,
    meta: item.meta || {},
    children: item.children ? pushChildren(item.children) : [],
  });
});

// 路由定义
const routes = [
  {
    path: "/",
    component: Main,
    children: menu,
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/Login/Login.vue"),
    meta: { title: "登录" },
  },
  {
    path: "/register",
    name: "register",
    component: () => import("@/views/Login/Register.vue"),
    meta: { title: "注册" },
  },
  // {
  //   path: "/403",
  //   name: "forbidden",
  //   component: () => import("@/views/Error/403.vue"), // 自行创建一个403页面
  //   meta: { title: "无权限" },
  // },
];

const router = new VueRouter({
  // mode: "history", // 根据需要打开
  routes,
});

// 路由守卫：登录验证 + 角色权限判断
router.beforeEach((to, from, next) => {
  const userInfoStr = localStorage.getItem("userInfo");
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;
  const userRole = userInfo?.role;

  if (to.path === "/login" || to.path === "/register") {
    next();
  } else if (!userInfo) {
    next("/login"); // 未登录跳转登录页
  } else {
    // 需要角色权限的页面
    if (to.meta?.requireRole && to.meta.requireRole !== userRole) {
      next("/"); // 没权限跳转 首页 页面
    } else {
      next(); // 有权限或无需校验，正常进入
    }
  }
});

export default router;
