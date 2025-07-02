<!-- 侧边栏菜单 -->
<template>
  <div class="asideContainer">
    <!-- 菜单 -->
    <el-menu
      class="el-menu-vertical-demo"
      background-color="#2f4050"
      text-color="#e1e3e6"
      active-text-color="#3c9cff"
      router
      unique-opened
      :default-active="$route.path"
    >
      <el-menu-item class="title">
        <img src="@/assets/logo.png" alt="" />
        <span>悦享音乐</span>
      </el-menu-item>
      <fragment v-for="(item, index) in navData" :key="item.path">
        <!-- 一级菜单（没有任何子级菜单）-->
        <el-menu-item :index="item.path" v-if="!item.children">
          <i :class="item.icon"></i>
          <span>
            {{ item.title }}
          </span>
        </el-menu-item>
        <!-- 一级菜单（有子级菜单）-->
        <el-submenu :index="item.path" v-else>
          <template slot="title">
            <i :class="item.icon"></i>
            <span>{{ item.title }}</span>
          </template>
          <!-- 遍历二级菜单容器 -->
          <fragment v-for="(i, index) in item.children" :key="i.path">
            <el-menu-item
              :index="i.path"
              v-if="i.show == 'admin' && userInfo.role == 0"
            >
              <i :class="i.icon"></i>
              <span>{{ i.title }}</span>
            </el-menu-item>
            <el-menu-item :index="i.path" v-if="i.show == 'all'">
              <i :class="i.icon"></i>
              <span>{{ i.title }}</span>
            </el-menu-item>
            <el-menu-item
              :index="i.path"
              v-if="i.show == 'singer' && userInfo.role == 1"
            >
              <i :class="i.icon"></i>
              <span>{{ i.title }}</span>
            </el-menu-item>
          </fragment>
        </el-submenu>
      </fragment>
    </el-menu>
  </div>
</template>

<script>
import navData from "@/utils/navData.js";

export default {
  data() {
    return {
      navData: navData,
    };
  },
  computed: {
    userInfo() {
      return JSON.parse(localStorage.getItem("userInfo"));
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
// 菜单
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px;
  min-height: 400px;
}
</style>