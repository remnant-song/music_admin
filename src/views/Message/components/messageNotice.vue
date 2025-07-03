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
      <el-collapse v-model="activeName" accordion style="border: none">
        <el-collapse-item
          v-for="(item, index) in allMessage"
          :key="item.id"
          :title="item.title"
          :name="index + 1"
          class="minHeight"
        >
          {{ item.msg }}
        </el-collapse-item>
      </el-collapse>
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
<style lang="less" scoped>
.header {
  height: 40px;
  line-height: 40px;
  padding-left: 15px;
  background-color: #fff;
}
.main {
  margin: 15px;
  background-color: #fff;
  padding: 20px;
}
.minHeight {
  /deep/ .el-collapse-item__header {
    font-size: 16px;
    margin-bottom: 10px;
  }
}
</style>