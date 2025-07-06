<!-- 歌曲发布 -->
<template>
  <div>
    <el-breadcrumb separator="/" class="header">
      <el-breadcrumb-item>
        <i class="el-icon-user-solid" style="margin-right: 8px"></i>
        管理中心
      </el-breadcrumb-item>
      <el-breadcrumb-item>发布歌曲</el-breadcrumb-item>
    </el-breadcrumb>
    <div class="main">
      <el-form
        ref="formDataRef"
        :model="formData"
        label-width="110px"
        :rules="rules"
      >
        <el-form-item
          label="歌曲名："
          prop="musicName"
          :rules="rules.musicName"
        >
          <el-input
            v-model="formData.musicName"
            placeholder="请输入歌曲名"
          ></el-input>
        </el-form-item>
        <el-form-item label="是否锁定：" prop="isLock" :rules="rules.isLock">
          <el-select v-model="formData.isLock" placeholder="请选择">
            <el-option
              v-for="item in lockOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <!-- 上传封面 -->
        <el-form-item label="封面：">
          <el-upload
            class="uploadImage"
            :action="actionImgUrl"
            :show-file-list="false"
            :on-success="handleUploadSuccess"
            :on-error="handleUploadError"
            :before-upload="beforeImgUpload"
          >
            <el-image
              :src="formData.bgImg"
              class="headImage"
              v-if="formData.bgImg"
            ></el-image>
            <i v-else class="el-icon-plus"></i>
          </el-upload>
        </el-form-item>
        <!-- 上传音频 -->
        <el-form-item label="音频文件：">
          <el-upload
            v-model="formData.musicFile"
            :file-list="musicList"
            :action="actionMusicUrl"
            :show-file-list="true"
            :on-success="handleMusicFileSuccess"
            :on-error="handleUploadError"
            :beforeUpload="beforeAvatarUpload"
            :on-change="changeUpload"
          >
            <i class="el-icon-upload uploadIcon"> 上传音频</i>
          </el-upload>
        </el-form-item>
        <!-- 上传歌词文件 -->
        <el-form-item label="歌词文件：">
          <el-upload
            v-model="formData.lyricFile"
            :file-list="lyricList"
            :action="actionLrcUrl"
            :show-file-list="true"
            :on-success="handleUploadLyricSuccess"
            :on-error="handleUploadError"
            :beforeUpload="beforeUploadLyric"
            :on-change="changeUpload"
          >
            <i class="el-icon-upload uploadIcon"> 上传歌词</i>
          </el-upload>
        </el-form-item>
        <el-form-item label="标签">
          <el-tag
            :key="tag"
            v-for="tag in dynamicTags"
            closable
            :disable-transitions="false"
            @close="handleClose(tag)"
          >
            {{ tag }}
          </el-tag>
          <el-input
            class="input-new-tag"
            v-if="inputVisible"
            v-model="inputValue"
            ref="saveTagInput"
            size="small"
            @keyup.enter.native="handleInputConfirm"
            @blur="handleInputConfirm"
          >
          </el-input>
          <el-button
            v-else
            class="button-new-tag"
            size="small"
            @click="showInput"
            >+ New Tag</el-button
          >
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit"> 提交 </el-button>
          <el-button @click="resetForm"> 重置表单</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      formData: {
        musicName: "",
        musicFile: "",
        isLock: "",
        bgImg: "",
        lyricFile: "",
      },
      lyricList: [],
      musicList: [],
      dynamicTags: [],
      inputVisible: false,
      inputValue: "",
      lockOptions: [
        {
          value: 0,
          label: "正常",
        },
        {
          value: 1,
          label: "锁定",
        },
      ],
      timeLength: "", // 歌曲时长
      actionImgUrl: "/upload/upImage", // 上传图片的目的地址
      actionMusicUrl:"/upload/upMusic", // 上传音频的目的地址
      actionLrcUrl:"/upload/upLyric", // 上传歌词的目的地址
      // 校验规则
      rules: {
        musicName: [
          {
            required: true,
            message: "歌曲名不能为空",
            trigger: "blur",
          },
          {
            min: 1,
            max: 30,
            message: "歌曲名长度在 1 到 15 个字符",
            trigger: "blur",
          },
        ],
        isLock: [
          {
            required: true,
            message: "请选择其中一项",
            trigger: "blur",
          },
        ],
        musicFile: [
          {
            required: true,
            message: "请上传音频文件",
            trigger: "blur",
          },
        ],
        lyricFile: [
          {
            required: true,
            message: "请上传歌词文件",
            trigger: "blur",
          },
        ],
      },
    };
  },
  methods: {
    // 上传音频文件成功钩子
    handleMusicFileSuccess(res) {
      this.formData.musicFile = res.data.url;
      this.timeLength = res.data.timelength;
    },
    // 上传歌词成功钩子
    handleUploadLyricSuccess(res) {
      this.formData.lyricFile = res.data.url;
    },
    // 上传文件限制--只能上传mp3格式的文件
    beforeAvatarUpload(file) {
      var testmsg = file.name.substring(file.name.lastIndexOf(".") + 1);
      const extension = testmsg === "mp3";
      if (!extension) {
        this.$message({
          message: "上传文件只能是mp3格式！",
          type: "error",
        });
      }
      return extension;
    },
    // 上传文件限制--只能上传lrc格式的文件
    beforeUploadLyric(file) {
      var testmsg = file.name.substring(file.name.lastIndexOf(".") + 1);
      const extension = testmsg === "lrc";
      if (!extension) {
        this.$message({
          message: "上传文件只能是lrc格式！",
          type: "error",
        });
      }
      return extension;
    },
    //选择完图片后自动上传，并拿到服务器返回的图片url地址
    handleUploadSuccess(res) {
      this.formData.bgImg = res.data.url;
    },
    handleUploadError() {
      this.$message.error("上传失败，请重试");
    },
    // 对上传的文件类型及大小进行限制
    beforeImgUpload(file) {
      const isJPG =
        file.type === "image/jpeg" ||
        file.type === "image/png" ||
        file.type === "image/jpg" ||
        file.type === "image/gif";
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isJPG) {
        this.$notify.warning({
          title: "警告",
          message:
            "请上传格式为image/png, image/gif, image/jpg, image/jpeg的图片",
        });
      }
      if (!isLt2M) {
        this.$notify.warning({
          title: "警告",
          message: "图片大小必须小于2M",
        });
      }
      return isJPG && isLt2M;
    },
    // 关闭tag标签
    handleClose(tag) {
      this.dynamicTags.splice(this.dynamicTags.indexOf(tag), 1);
    },
    // 添加tag标签
    showInput() {
      this.inputVisible = true;
      this.$nextTick((_) => {
        this.$refs.saveTagInput.$refs.input.focus();
      });
    },
    // 离开tag标签
    handleInputConfirm() {
      let inputValue = this.inputValue;
      if (inputValue) {
        this.dynamicTags.push(inputValue);
      }
      this.inputVisible = false;
      this.inputValue = "";
    },
    // 修改上传的文件（覆盖上一个文件，注意不能有limit限制）
    changeUpload(file, fileList) {
      if (fileList.length > 1) {
        fileList.splice(0, 1);
      }
    },
    // 提交
    onSubmit() {
  this.$refs.formDataRef.validate((valid) => {
    if (valid) {
      this.$store
        .dispatch("manage/addMusic", {
          musicName: this.formData.musicName,
          musicUrl: this.formData.musicFile,
          activation: this.formData.isLock,
          imageUrl: this.formData.bgImg,
          lyric: this.formData.lyricFile,
          timelength: this.timeLength,
          tagList: this.dynamicTags,
        })
        .then(() => {
          // this.$notify({
          //   title: "成功",
          //   message: "歌曲发布成功",
          //   type: "success",
          // });
          this.resetForm(); // ✅ 清空数据
          // 可选：跳转页面
          // this.$router.push("/songManage");
        })
        .catch(() => {
          this.$notify.error({
            title: "错误",
            message: "发布失败，请重试",
          });
        });
    } else {
      this.$notify.error({
        title: "错误",
        message: "请按要求填写表单",
      });
      return false;
    }
  });
},

    // onSubmit() {
    //   this.$refs.formDataRef.validate((valid) => {
    //     if (valid) {
    //       this.$store.dispatch("manage/addMusic", {
    //         musicName: this.formData.musicName,
    //         musicUrl: this.formData.musicFile,
    //         activation: this.formData.isLock,
    //         imageUrl: this.formData.bgImg,
    //         lyric: this.formData.lyricFile,
    //         timelength: this.timeLength,
    //         tagList: this.dynamicTags,
    //       });
    //     } else {
    //       this.$notify.error({
    //         title: " 错误",
    //         message: " 请按要求输入 ",
    //       });
    //       return false;
    //     }
    //   });
    // },
    // 重置表单
    resetForm() {
      this.$refs.formDataRef.resetFields();
      this.formData.bgImg = "";
      this.lyricList = [];
      this.musicList = [];
      this.dynamicTags = [];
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
// 上传图片
.uploadImage {
  width: 100px;
  height: 100px;
  line-height: 100px;
  border: 1px dashed #d9d9d9;
  text-align: center;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  .headImage {
    width: 100px;
    height: 100px;
  }
}
.uploadIcon {
  width: 100px;
  height: 30px;
  line-height: 30px;
  border: 1px dotted #333;
  text-align: center;
}
// tags标签
.el-tag + .el-tag {
  margin-left: 10px;
}
.button-new-tag {
  margin-left: 10px;
  height: 32px;
  line-height: 30px;
  padding-top: 0;
  padding-bottom: 0;
}
.input-new-tag {
  width: 90px;
  margin-left: 10px;
  vertical-align: bottom;
}
</style>