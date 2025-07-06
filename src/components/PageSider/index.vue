<template>
  <div class="asideContainer">
    <el-menu
      class="el-menu-vertical-demo"
      background-color="#2f4050"
      text-color="#e1e3e6"
      active-text-color="#3c9cff"
      router
      unique-opened
      :default-active="$route.path"
    >
      <el-menu-item class="title" disabled>
        <img src="@/assets/logo.png" alt="" />
        <span>悦享音乐</span>
      </el-menu-item>

      <!-- 遍历过滤后的菜单 -->
      <template v-for="item in filteredMenu">
        <!-- 一级菜单无子 -->
        <el-menu-item
          v-if="!item.children || item.children.length === 0"
          :key="item.path"
          :index="item.path"
        >
          <i :class="item.icon"></i>
          <span>{{ item.title }}</span>
        </el-menu-item>

        <!-- 一级菜单有子 -->
        <el-submenu v-else :key="item.path" :index="item.path">
          <template #title>
            <i :class="item.icon"></i>
            <span>{{ item.title }}</span>
          </template>
          <el-menu-item
            v-for="child in item.children"
            :key="child.path"
            :index="child.path"
          >
            <i :class="child.icon"></i>
            <span>{{ child.title }}</span>
          </el-menu-item>
        </el-submenu>
      </template>
    </el-menu>
  </div>
</template>

<script>
import navData from "@/utils/navData";

export default {
  name: "PageSider",
  computed: {
    userInfo() {
      return JSON.parse(localStorage.getItem("userInfo") || "{}");
    },
    filteredMenu() {
      const role = this.userInfo.role ?? "all";

      function filterMenu(menu) {
        return menu
          .map((item) => {
            const show = item.show || "all";

            const visible =
              show === "all" ||
              (show === "admin" && role === 0) ||
              (show === "singer" && role === 1);

            if (!visible) return null;

            if (item.children && item.children.length > 0) {
              const filteredChildren = filterMenu(item.children);
              if (filteredChildren.length > 0) {
                return { ...item, children: filteredChildren };
              } else {
                return null;
              }
            }

            return item;
          })
          .filter(Boolean);
      }

      return filterMenu(navData);
    },
  },
};
</script>

<style lang="less" scoped>
.asideContainer {
  height: 100%;

  .title {
    height: 60px;
    line-height: 60px;
    padding-left: 30px;
    background-color: #2f4050;

    img {
      width: 20px;
      height: 20px;
      margin-right: 10px;
    }

    span {
      font-size: 20px;
      color: #fff;
    }
  }
}

.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px;
  min-height: 400px;
}
</style>
