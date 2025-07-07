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
      <el-form ref="formDataRef" :model="formData" label-width="110px" :rules="rules">
        <el-form-item label="歌曲名：" prop="musicName">
          <el-input v-model="formData.musicName" placeholder="请输入歌曲名" />
        </el-form-item>

        <el-form-item label="是否锁定：" prop="isLock">
          <el-select v-model="formData.isLock" placeholder="请选择">
            <el-option v-for="item in lockOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>

        <!-- 封面裁剪上传 -->
        <el-form-item label="封面：">
          <el-upload
            class="uploadImage"
            :show-file-list="false"
            :before-upload="beforeRead"
            accept="image/*"
            name="file"
          >
            <el-image :src="formData.bgImg" class="headImage" v-if="formData.bgImg" />
            <i v-else class="el-icon-plus"></i>
          </el-upload>
        </el-form-item>

        <!-- 裁剪弹窗 -->
        <el-dialog title="裁剪封面" :visible.sync="cropperDialogVisible" width="600px">
            <!--fixed-box="false" 改为不固定框 -->
          <vue-cropper
            ref="cropper"
            :img="rawImg"
            :output-size="1"
            :output-type="'jpeg'"
            :auto-crop="true"
            :fixed-box="false" 
            :fixed="true"   
            :fixed-number="[1,1]"
            :auto-crop-width="200"
            :auto-crop-height="200"
            :can-move-box="true"
            :center-box="true"
            style="height: 400px"
          />
          <span slot="footer" class="dialog-footer">
            <el-button @click="cropperDialogVisible = false">取消</el-button>
            <el-button type="primary" @click="cropImage">裁剪并上传</el-button>
          </span>
        </el-dialog>

        <!-- 音频文件 -->
        <el-form-item label="音频文件：">
          <el-upload
            v-model="formData.musicFile"
            :file-list="musicList"
            :action="actionMusicUrl"
            :show-file-list="true"
            :on-success="handleMusicFileSuccess"
            :on-error="handleUploadError"
            :before-upload="beforeAvatarUpload"
            :on-change="changeUpload"
          >
            <i class="el-icon-upload uploadIcon"> 上传音频</i>
          </el-upload>
        </el-form-item>

        <!-- 歌词文件 -->
        <el-form-item label="歌词文件：">
          <el-upload
            v-model="formData.lyricFile"
            :file-list="lyricList"
            :action="actionLrcUrl"
            :show-file-list="true"
            :on-success="handleUploadLyricSuccess"
            :on-error="handleUploadError"
            :before-upload="beforeUploadLyric"
            :on-change="changeUpload"
          >
            <i class="el-icon-upload uploadIcon"> 上传歌词</i>
          </el-upload>
        </el-form-item>

        <!-- 标签 -->
        <el-form-item label="标签">
          <el-tag
            v-for="tag in dynamicTags"
            :key="tag"
            closable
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
          />
          <el-button v-else class="button-new-tag" size="small" @click="showInput">+ New Tag</el-button>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="onSubmit">提交</el-button>
          <el-button @click="resetForm">重置表单</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
import { VueCropper } from 'vue-cropper'

export default {
  components: { VueCropper },
  data() {
    return {
      formData: {
        musicName: '',
        musicFile: '',
        isLock: '',
        bgImg: '',
        lyricFile: ''
      },
      lyricList: [],
      musicList: [],
      dynamicTags: [],
      inputVisible: false,
      inputValue: '',
      timeLength: '',
      lockOptions: [
        { value: 0, label: '正常' },
        { value: 1, label: '锁定' }
      ],
      actionImgUrl: '/upload/upImage',
      actionMusicUrl: '/upload/upMusic',
      actionLrcUrl: '/upload/upLyric',
      cropperDialogVisible: false,
      rawImg: null,
      originalFile: null,  // 保存原始上传文件，带名字
      rules: {
        musicName: [
          { required: true, message: '歌曲名不能为空', trigger: 'blur' },
          { min: 1, max: 30, message: '长度在1到30字符', trigger: 'blur' }
        ],
        isLock: [{ required: true, message: '请选择状态', trigger: 'change' }]
      }
    }
  },
  methods: {
    beforeRead(file) {
      this.originalFile = file  // 保存原始文件
      const reader = new FileReader()
      reader.onload = (e) => {
        this.rawImg = e.target.result
        this.cropperDialogVisible = true
      }
      reader.readAsDataURL(file)
      return false  // 阻止 el-upload 自动上传，交给裁剪后上传
    },
    cropImage() {
      this.$refs.cropper.getCropBlob((blob) => {
        // 用原文件名和裁剪得到的 blob 构造一个 File 对象
        const croppedFile = new File([blob], this.originalFile.name, { type: blob.type })

        const formData = new FormData()
        formData.append('file', croppedFile)  // 带名字上传

        this.$axios
          .post(this.actionImgUrl, formData)
          .then((res) => {
            this.formData.bgImg = res.data.data.url
            this.$message.success('封面上传成功')
            this.cropperDialogVisible = false
          })
          .catch(() => {
            this.$message.error('上传失败')
          })
      })
    },
    handleMusicFileSuccess(res) {
      this.formData.musicFile = res.data.url
      this.timeLength = res.data.timelength
    },
    handleUploadLyricSuccess(res) {
      this.formData.lyricFile = res.data.url
    },
    beforeAvatarUpload(file) {
      const ext = file.name.split('.').pop()
      if (ext !== 'mp3') {
        this.$message.error('只能上传mp3文件')
        return false
      }
      return true
    },
    beforeUploadLyric(file) {
      const ext = file.name.split('.').pop()
      if (ext !== 'lrc') {
        this.$message.error('只能上传lrc文件')
        return false
      }
      return true
    },
    handleUploadError() {
      this.$message.error('上传失败')
    },
    handleClose(tag) {
      this.dynamicTags.splice(this.dynamicTags.indexOf(tag), 1)
    },
    showInput() {
      this.inputVisible = true
      this.$nextTick(() => {
        this.$refs.saveTagInput.$refs.input.focus()
      })
    },
    handleInputConfirm() {
      if (this.inputValue) {
        this.dynamicTags.push(this.inputValue)
      }
      this.inputVisible = false
      this.inputValue = ''
    },
    changeUpload(file, fileList) {
      if (fileList.length > 1) fileList.splice(0, 1)
    },
    onSubmit() {
      this.$refs.formDataRef.validate((valid) => {
        if (valid) {
          this.$store
            .dispatch('manage/addMusic', {
              musicName: this.formData.musicName,
              musicUrl: this.formData.musicFile,
              activation: this.formData.isLock,
              imageUrl: this.formData.bgImg,
              lyric: this.formData.lyricFile,
              timelength: this.timeLength,
              tagList: this.dynamicTags
            })
            .then(() => {
              this.$message.success('发布成功')
              this.resetForm()
            })
            .catch(() => {
              this.$message.error('发布失败')
            })
        }
      })
    },
    resetForm() {
      this.$refs.formDataRef.resetFields()
      this.formData.bgImg = ''
      this.lyricList = []
      this.musicList = []
      this.dynamicTags = []
    }
  }
}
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
.uploadImage {
  width: 100px;
  height: 100px;
  line-height: 100px;
  border: 1px dashed #d9d9d9;
  text-align: center;
  cursor: pointer;
  .headImage {
    width: 100px;
    height: 100px;
    object-fit: cover;
  }
}
.uploadIcon {
  width: 100px;
  height: 30px;
  line-height: 30px;
  border: 1px dotted #333;
  text-align: center;
}
.el-tag + .el-tag {
  margin-left: 10px;
}
.button-new-tag {
  margin-left: 10px;
}
.input-new-tag {
  width: 90px;
  margin-left: 10px;
  vertical-align: bottom;
}
</style>
