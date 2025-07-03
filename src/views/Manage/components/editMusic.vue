<!-- 修改歌曲信息弹窗 -->
<template>
  <div>
    <el-dialog
      title="修改歌曲信息"
      :visible="dialogVisible"
      width="60%"
      :modal-append-to-body="false"
      :before-close="closeDialog"
    >
      <el-form
        ref="editFormRef"
        :model="editForm"
        label-width="110px"
        :rules="rules"
      >
        <el-form-item
          label="歌曲名："
          prop="musicName"
          :rules="rules.musicName"
        >
          <el-input
            v-model="editForm.musicName"
            placeholder="请输入歌曲名"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="是否锁定："
          prop="activation"
          :rules="rules.activation"
        >
          <el-select v-model="editForm.activation" placeholder="请选择">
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
              :src="editForm.imageUrl"
              class="headImage"
              v-if="editForm.imageUrl"
            ></el-image>
            <i v-else class="el-icon-plus"></i>
          </el-upload>
        </el-form-item>
        <!-- 上传音频 -->
        <el-form-item label="音频文件：">
          <el-upload
            v-model="editForm.musicUrl"
            :file-list="musicList"
            :action="actionMusicUrl"
            :show-file-list="true"
            :on-success="handleMusicFileSuccess"
            :on-error="handleUploadError"
            :beforeUpload="beforeAvatarUpload"
            :on-change="changeUpload"
          >
            <i class="el-icon-upload uploadIcon"> 重传音频</i>
          </el-upload>
        </el-form-item>
        <!-- 上传歌词文件 -->
        <el-form-item label="歌词文件：">
          <el-upload
            v-model="editForm.lyric"
            :file-list="lyricList"
            :action="actionLrcUrl"
            :show-file-list="true"
            :on-success="handleUploadLyricSuccess"
            :on-error="handleUploadError"
            :beforeUpload="beforeUploadLyric"
            :on-change="changeUpload"
          >
            <i class="el-icon-upload uploadIcon"> 重传歌词</i>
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
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="edit('editFormRef')"
            >修改</el-button
          >
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import { has } from "lodash-es";

export default {
  props: {
    pagesize: {
      type: Number,
      default: 5,
    },
    currentPage: {
      type: Number,
      default: 1,
    },
    keyword: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      dialogVisible: false, // 控制弹窗的显示
      editForm: {
        musicName: "",
        musicUrl: "",
        activation: "",
        imageUrl: "",
        lyric: "",
      },
      lyricList: [],
      musicList: [],
      dynamicTags: [],
      musicId: "",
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
      actionImgUrl: process.env.VUE_APP_BASE_URL + "/upload/upImage", // 上传图片的目的地址
      actionMusicUrl: process.env.VUE_APP_BASE_URL + "/upload/upMusic", // 上传音频的目的地址
      actionLrcUrl: process.env.VUE_APP_BASE_URL + "/upload/upLyric", // 上传歌词的目的地址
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
            max: 15,
            message: "歌曲名长度在 1 到 15 个字符",
            trigger: "blur",
          },
        ],
        activation: [
          {
            required: true,
            message: "请选择其中一项",
            trigger: "blur",
          },
        ],
        musicUrl: [
          {
            required: true,
            message: "请上传音频文件",
            trigger: "blur",
          },
        ],
        lyric: [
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
    open(musicData) {
      this.dialogVisible = true;
      this.musicId = musicData.musicId;
      // 初始化表单数据
      for (let key in musicData) {
        if (has(this.editForm, key)) {
          this.editForm[key] = musicData[key];
        }
      }
      this.timelength = musicData.timelength;
      this.dynamicTags = musicData.tags ? musicData.tags.split(",") : [];
    },
    closeDialog() {
      this.dialogVisible = false;
      this.lyricList = [];
      this.musicList = [];
    },
    // 上传音频文件成功钩子
    handleMusicFileSuccess(res) {
      this.editForm.musicUrl = res.data.url;
      this.timeLength = res.data.timelength;
    },
    // 上传歌词成功钩子
    handleUploadLyricSuccess(res) {
      this.editForm.lyric = res.data.url;
      this.$message({
        message: "上传成功",
        type: "success",
      });
    },
    // 修改上传的文件（覆盖上一个文件，注意不能有limit限制）
    changeUpload(file, fileList) {
      if (fileList.length > 1) {
        fileList.splice(0, 1);
      }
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
      // console.log("图片", res);
      this.editForm.imageUrl = res.data.url;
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
    // 修改
    edit(editFormRef) {
      this.$refs[editFormRef].validate((valid) => {
        if (valid) {
          this.$store
            .dispatch("manage/editMusic", {
              musicId: this.musicId,
              musicName: this.editForm.musicName,
              musicUrl: this.editForm.musicUrl,
              activation: this.editForm.activation,
              imageUrl: this.editForm.imageUrl,
              lyric: this.editForm.lyric,
              timelength: this.timeLength,
              tagList: this.dynamicTags,
            })
            .then(() => {
              this.closeDialog();
              this.$store.dispatch("manage/getSingerMusicManageData", {
                pn: this.currentPage,
                size: this.pagesize,
                keyword: this.keyword,
              });
            });
        } else {
          this.$message({
            message: "请检查输入的内容是否合规",
            type: "warning",
          });
          return false;
        }
      });
    },
  },
};
</script>

<style lang="less" scoped>
/deep/ .el-dialog__body {
  padding: 10px 30px;
}
// 上传图片
.uploadImage {
  width: 100px;
  height: 100px;
  line-height: 100px;
  border: 1px dashed #d9d9d9;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  text-align: center;
  .pic {
    width: 100%;
    height: 100%;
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