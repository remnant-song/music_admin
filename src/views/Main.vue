<template>
  <div>
    <el-container class="home-container">
      <el-aside width="200px">
        <PageSider class="page-sider"></PageSider>
      </el-aside>
      <el-container>
        <el-header>
          <PageHeader></PageHeader>
        </el-header>
        <el-main>
          <!-- <transition mode="out-in"> -->
          <router-view></router-view>
          <!-- </transition> -->
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
import PageSider from "@/components/PageSider/index.vue";
import PageHeader from "@/components/PageHeader/index.vue";
export default {
  name: "Main",
  components: { PageSider, PageHeader },
};
</script>

<style scoped lang="less">
.home-container {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
}
.el-aside {
  height: 100%;
  background-color: #2f4050;
  overflow: hidden;
}
.page-sider {
  height: 100%;
}
.el-header {
  padding: 0;
  margin: 0;
}
.el-main {
  padding: 0;
  overflow-x: hidden;
}
</style>