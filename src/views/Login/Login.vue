<!-- 登录 -->
<template>
  <div class="loginContainer">
    <div class="box">
      <h3 class="btitle">欢迎登录</h3>
      <el-form :model="loginForm" ref="loginFormRef" status-icon>
        <div class="bform">
          <el-form-item prop="username">
            <el-input
              type="text"
              v-model="loginForm.username"
              autocomplete="off"
              placeholder="用户名/手机号/邮箱"
            />
          </el-form-item>
          <el-form-item prop="password" :rules="rules.passwordRules">
            <el-input
              type="password"
              v-model="loginForm.password"
              autocomplete="off"
              placeholder="密码"
              @keyup.enter="handleLogin('loginFormRef')"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              type="goon"
              @click="handleLogin('loginFormRef')"
              round
              class="login"
              >登录</el-button
            >
            <span class="toRegister" @click="toRegister">注册</span>
          </el-form-item>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import rules from "../../utils/validator.js";

export default {
  data() {
    return {
      loginForm: {
        username: "",
        password: "",
      },
      rules,
    };
  },
  methods: {
    handleLogin(loginFormRef) {
      this.$refs.loginFormRef.validate((valid) => {
        if (valid) {
          
          this.$store
            .dispatch("app/login", this.loginForm)
            .then(() => {
              this.$router.push({
                path: "/",
              });
            })
            .catch((err) => {
              console.error("登录失败:", err);
              this.$message.error(err.message || "登录失败，请重试");
            });
        } else {
          this.$notify.error({
            title: " 错误",
            message: " 请输入正确的用户名密码",
          });
          return false;
        }
      });

    //     handleLogin(loginFormRef) {
    // this.$refs[loginFormRef].validate((valid) => {
    //   if (valid) {
    //     // 模拟校验用户名和密码
    //     if (
    //       this.loginForm.username === "admin" &&
    //       this.loginForm.password === "123456"
    //     ) {
    //       // 模拟登录成功，写入token或标识
    //       localStorage.setItem("token", "mock-token");
    //       localStorage.setItem(
    //         "userInfo",
    //         JSON.stringify({ username: "admin", role: 0 })
    //       );
    //       this.$message.success("登录成功");
    //       this.$router.push({ path: "/" });
    //     } else {
    //       this.$message.error("用户名或密码错误");
    //     }
    //   } else {
    //     this.$notify.error({
    //       title: "错误",
    //       message: "请输入正确的用户名密码",
    //     });
    //   }
    // });
  
    },
    // 注册
    toRegister() {
      this.$router.push({
        path: "/register",
      });
      this.$refs.loginFormRef.resetFields();
    },
  },
};
</script>
<style lang="less" scoped>
.loginContainer {
  width: 45%;
  height: 70vh;
  position: relative;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-left: 1px solid #e9ecef;
  border-top: 1px solid #e9ecef;
  border-radius: 20px;
  box-shadow: 6px 6px 6px #ced4da;
  background-color: #fff;
  text-align: center;
}
.box {
  width: 80%;
  height: 80%;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
.btitle {
  font-size: 2.5em;
  font-family: "楷体";
  font-weight: bold;
  color: #759aa0;
  color: #48d1cc;
}
.bform {
  width: 100%;
  height: 100%;
  padding: 20px 0px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  margin-top: 30px;
}
.toRegister {
  font-size: 0.5em;
  margin-left: 85px;
  color: #999;
}

.el-button--goon {
  color: #fff;
  background-color: #48d1cc;
}
</style>