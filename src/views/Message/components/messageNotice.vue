<!-- 消息通知 -->
<template>
  <div>
    <el-breadcrumb separator="/" class="header">
      <el-breadcrumb-item>
        <i class="el-icon-message-solid" style="margin-right: 8px"></i>
        消息中心
      </el-breadcrumb-item>
      <el-breadcrumb-item>消息通知</el-breadcrumb-item>
    </el-breadcrumb>

    <div class="main">
      <el-empty v-if="!allMessage.length" description="暂无消息通知" />
      <transition-group name="fade" tag="div">
        <div
          class="message-card"
          v-for="(item) in allMessage"
          :key="item.id"
        >
          <div class="message-header">
            <i class="el-icon-bell icon-blue"></i>
            <span class="message-title">{{ item.title }}</span>
          </div>
          <div class="message-content">{{ item.msg }}</div>
        </div>
      </transition-group>
    </div>
  </div>
</template>


<script>
import { mapGetters } from "vuex";

export default {
  name: "",
  data() {
    return {
      activeName: "1",
    };
  },
  mounted() {
    this.$store.dispatch("message/gainAllMessage");
    this.$store.dispatch("message/modifyAllMsgRead");
  },
  computed: {
    ...mapGetters(["allMessage"]),
  },
};
</script>


<style lang="less">
.header {
  height: 40px;
  line-height: 40px;
  padding-left: 15px;
  background-color: #fff;
}

.main {
  margin: 15px;
  background-color: #fff;
  padding: 30px;
  min-height: 500px;
}

.message-card {
  border: 1px solid #ebeef5;
  border-radius: 10px;
  padding: 15px 20px;
  margin-bottom: 15px;
  background-color: #f9f9f9;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);

  &:hover {
    background-color: #f2f6fc;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  }
}

.message-header {
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 10px;

  .icon-blue {
    color: #409eff;
    margin-right: 8px;
  }
}

.message-title {
  color: #303133;
}

.message-content {
  font-size: 14px;
  color: #606266;
  line-height: 1.6;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
