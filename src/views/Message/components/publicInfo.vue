<!-- 发布消息 -->
<template>
  <div>
    <el-breadcrumb separator="/" class="header">
      <el-breadcrumb-item>
        <i class="el-icon-user-solid" style="margin-right: 8px"></i>
        消息中心
      </el-breadcrumb-item>
      <el-breadcrumb-item>发布消息</el-breadcrumb-item>
    </el-breadcrumb>
    <div class="main">
      <el-form
        ref="formDataRef"
        :model="formData"
        label-width="80px"
        :rules="rules"
      >
        <el-form-item label="标题" prop="title" :rules="rules.title">
          <el-input v-model="formData.title"></el-input>
        </el-form-item>
        <el-form-item label="内容" prop="content" :rules="rules.content">
          <el-input
            type="textarea"
            v-model="formData.content"
            maxlength="200"
            show-word-limit
          ></el-input>
        </el-form-item>
        <el-form-item label="是否群发">
          <el-switch v-model="isMass"></el-switch>
        </el-form-item>
        <el-form-item label="发送给谁">
          <!-- 不群发 -->
          <el-input
            v-model.number="formData.senderId"
            placeholder="请输入接收人的ID"
            v-if="!isMass"
          ></el-input>
          <!-- 群发 -->
          <el-select v-model="formData.group" placeholder="请选择" v-else>
            //删除了v-for="(item,index)"中的index,index没有使用，其他文件中的类似
            <el-option
              v-for="(item) in massOptions"  
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit" style="float: right">
            发送
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
import { Message } from "element-ui";

export default {
  data() {
    return {
      formData: {
        title: "",
        content: "",
        group: "",
        senderId: "",
      },
      // 群发对象
      massOptions: [
        {
          value: "role1",
          label: "歌手",
        },
        {
          value: "role2",
          label: "普通用户",
        },
        {
          value: "all",
          label: "所有人",
        },
      ],
      isMass: false, // 决定是否群发
      // 校验规则
      rules: {
        title: [
          {
            required: true,
            message: "标题不能为空",
            trigger: "blur",
          },
          {
            min: 2,
            max: 15,
            message: "标题长度在 2 到 15 个字符",
            trigger: "blur",
          },
        ],
        content: [
          {
            required: true,
            message: "内容不能为空",
            trigger: "blur",
          },
        ],
        sender: [
          {
            required: true,
            message: "内容不能为空",
            trigger: "blur",
          },
        ],
      },
    };
  },
  methods: {
    onSubmit() {
      if (this.isMass) {
        this.formData.senderId = "";
      } else {
        this.formData.group = "";
      }
      this.$refs.formDataRef.validate((valid) => {
        if (valid) {
          if (this.formData.senderId || this.formData.group) {
            this.$store.dispatch("message/publicInfo", {
              title: this.formData.title,
              message: this.formData.content,
              togroup: this.formData.group,
              towhose: this.formData.senderId,
            }).then(()=>{
               // 重置表单
              this.$refs.formDataRef.resetFields();
              this.isMass = false;
              //刷新页面，只刷新本组件
              this.$router.go(0);
            });
          } else {
            Message({
              type: "error",
              message: "请选择发送给谁",
            });
            return false;
          }
        } else {
          this.$notify.error({
            title: " 错误",
            message: " 请按要求输入 ",
          });
          return false;
        }
      });
    },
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
  display: flex;
  justify-content: center;
  .el-form {
    width: 50%;
  }
}
</style>