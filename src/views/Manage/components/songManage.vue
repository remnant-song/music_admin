<!-- 歌曲管理 -->
<template>
  <div>
    <el-breadcrumb separator="/" class="header">
      <el-breadcrumb-item>
        <i class="el-icon-headset" style="margin-right: 8px"></i>
        管理中心
      </el-breadcrumb-item>
      <el-breadcrumb-item>歌曲管理</el-breadcrumb-item>
    </el-breadcrumb>
    <div class="main">
      <!-- 查询 -->
      <keep-alive>
        <el-input
          placeholder="请输入歌曲名进行查询"
          size="small"
          v-model="keyword"
          @input="handelQuery"
        >
        </el-input>
      </keep-alive>
      <!-- 表格 -->
      <el-table
        style="width: 100%"
        :data="
          userInfo.role == 0 ? adminMusicManageData : singerMusicManageData
        "
      >
        <el-table-column prop="musicId" label="歌曲ID" width="80px">
        </el-table-column>
        <el-table-column prop="userName" label="歌手"> </el-table-column>
        <el-table-column prop="musicName" label="歌曲名"> </el-table-column>
        <el-table-column prop="listenNumb" label="播放次数"> </el-table-column>
        <el-table-column prop="imageUrl" label="图片">
          <template slot-scope="scope">
            <!-- 修改歌曲后能立即刷新歌曲表格，为图片加上时间戳参数 ?t=xxx 强制刷新图片 -->
            <el-image
              style="width: 100px; height: 100px"
              :src="scope.row.imageUrl ? scope.row.imageUrl + '?t=' + Date.now() : ''"
            />
            <!-- <el-image
              style="width: 100px; height: 100px"
              :src="scope.row.imageUrl "
            ></el-image> -->
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间">
          <template slot-scope="scope">
            <span>{{ scope.row.createTime.split("T")[0] }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="activation"
          label="是否冻结"
          v-if="userInfo.role == 0"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.activation == 0 ? "正常" : "冻结" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="" label="操作" width="150px">
          <template slot-scope="scope">
            <div v-if="userInfo.role == 1">
              <i
                class="el-icon-delete"
                style="font-size: 20px; margin-right: 15px"
                @click="deleteMusic(scope.row.musicId)"
              ></i>
              <i
                class="el-icon-edit"
                style="font-size: 20px"
                @click="editMusic(scope.row)"
              ></i>
            </div>
            <div v-else>
              <el-button
                type="danger"
                size="mini"
                @click="freezeUser(scope.row.musicId)"
                >冻结</el-button
              >
              <el-button
                type="primary"
                size="mini"
                @click="unfreezeUser(scope.row.musicId)"
                >解冻</el-button
              >
            </div>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[5, 10, 20, 40]"
        :page-size="pagesize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="
          userInfo.role == 0 ? adminMusicManageTotal : singerMusicManageTotal
        "
      >
      </el-pagination>
    </div>
    <!-- 修改歌曲信息弹窗 -->
    <EditMusic
      ref="editMusicRef"
      :currentPage="currentPage"
      :pagesize="pagesize"
      :keyword="keyword"
    />
  </div>
</template>

<script>
import EditMusic from "./editMusic.vue";
import { mapGetters } from "vuex";

export default {
  components: { EditMusic },
  data() {
    return {
      currentPage: 1, //初始页
      pagesize: 5, //每页的数据
      keyword: "",
    };
  },
  mounted() {
    this.handleChose();
  },
  computed: {
    ...mapGetters([
      "adminMusicManageData",
      "adminMusicManageTotal",
      "singerMusicManageData",
      "singerMusicManageTotal",

    ]),
    userInfo() {
      return JSON.parse(localStorage.getItem("userInfo"));
    },
  },
  methods: {
    handelQuery() {
      this.handleChose();
    },
    // 根据登录用户选择调用哪个接口
    handleChose() {
      if (this.userInfo.role == 0) {
        this.getMusicManageData();
      } else if (this.userInfo.role == 1) {
        this.getSingerMusicManageData();
      }
    },
    // 获取歌曲管理表格数据（管理员登录）
    getMusicManageData() {
      this.$store.dispatch("manage/getMusicManageData", {
        pn: this.currentPage,
        size: this.pagesize,
        keyword: this.keyword,
      });
    },
    // 获取歌曲管理表格数据（歌手登录）
    getSingerMusicManageData() {
      this.$store.dispatch("manage/getSingerMusicManageData", {
        pn: this.currentPage,
        size: this.pagesize,
        keyword: this.keyword,
      });
    },
    freezeUser(musicId) {
      this.$confirm("确定要冻结这个歌曲吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$store.dispatch("manage/freezeMusic", musicId);
          setTimeout(() => {
            this.handleChose();
          }, 500);
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消冻结",
          });
        });
    },
    // 解冻歌曲
    unfreezeUser(musicId) {
      this.$confirm("确定要解冻这个歌曲吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$store.dispatch("manage/unfreezeMusic", musicId);
          setTimeout(() => {
            this.handleChose();
          }, 500);
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消解冻",
          });
        });
    },

    // 删除歌曲
    deleteMusic(musicId) {
      this.$confirm("确定要删除这个歌曲吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$store.dispatch("manage/deleteMusic", musicId);
          setTimeout(() => {
            this.getSingerMusicManageData();
          }, 500);
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },

    // 修改歌曲信息
    editMusic(musicData) {
      this.$refs.editMusicRef.open(musicData);
    },

    // 每页条数发生变化时
    handleSizeChange(size) {
      this.pagesize = size;
      this.handleChose();
    },
    // 当前页改变时
    handleCurrentChange(currentPage) {
      this.currentPage = currentPage;
      this.handleChose();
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
  .el-table {
    margin-top: 30px;
  }
}
.el-pagination {
  text-align: center;
  margin-top: 15px;
}
</style>