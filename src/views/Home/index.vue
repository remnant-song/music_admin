<!-- 首页 -->
<template>
  <div>
    <div class="homeContainer">
      <h3 class="bread">首页</h3>
      <!-- 欢迎 -->
      <div class="headContainer">
        <div class="sayHello">
          <el-image
            :src="userInfo.imageUrl ? userInfo.imageUrl : '/image/unload.png'"
            class="headImage"
          ></el-image>
          <div class="welcome">
            <p>{{ getTimeState }}</p>
            <p>Hi 欢迎回来</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 管理员登录展示 -->
    <div v-if="userInfo.role == 0">
      <!-- ✨ AI总结展示 -->
      <el-card class="monitor">
        <template #header>
          <h3>AI 数据总结</h3>
        </template>
        <div v-html="renderedSummary || '加载中...'" class="markdown-body"></div>
      </el-card>

      <!-- 数据监控 -->
      <el-card class="monitor">
        <div class="card">
          <el-row :gutter="12">
            <el-col :span="8">
              <el-card shadow="always">
                <span>{{ monitorData.regUser }}</span>
                <span>用户数量</span>
              </el-card>
            </el-col>
            <el-col :span="8">
              <el-card shadow="always">
                <span>{{ monitorData.regSinger }}</span>
                <span>歌手数量</span>
              </el-card>
            </el-col>
            <el-col :span="8">
              <el-card shadow="always">
                <span>{{ monitorData.musicNumb }}</span>
                <span>歌曲数量</span>
              </el-card>
            </el-col>
          </el-row>
        </div>
      </el-card>

      <!-- 用户日志 -->
      <el-card class="userLogs">
        <template #header>
          <h3>用户日志</h3>
        </template>
        <ul>
          <li v-for="(item, index) in logList.records" :key="index">
            {{ index + 1 + '. ' }}{{ item.userName }}
            <span v-if="item.doSome" style="color: #1890ff">{{ item.doSome }}</span>
            <span v-if="item.musicName">{{ item.musicName }}</span>
            <span style="float: right; margin-right: 20px" v-if="item.createDate">
              {{ item.createDate.split('T')[0] }}
            </span>
          </li>
        </ul>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[5, 10, 20, 40]"
          :page-size="pagesize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="logList.total"
        />
      </el-card>
    </div>

    <!-- 歌手登录展示 -->
    <div v-else-if="userInfo.role == 1">
      <el-card class="listen">
        <div style="height: 300px" ref="echarts"></div>
      </el-card>

      <!-- ✨ AI总结展示（歌手） -->
      <el-card class="monitor">
        <template #header>
          <h3>AI 数据总结</h3>
        </template>
        <div v-html="renderedSummary || '加载中...'" class="markdown-body"></div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import * as echarts from 'echarts';
import axios from 'axios';
import { marked } from 'marked';

export default {
  data() {
    return {
      currentPage: 1,
      pagesize: 5,
      summaryText: '',
      renderedSummary: '',
    };
  },
  computed: {
    ...mapGetters(['logList', 'monitorData', 'singerMusicMessage']),
    getTimeState() {
      const hours = new Date().getHours();
      if (hours <= 10) return '早上好!';
      if (hours <= 14) return '中午好!';
      if (hours <= 18) return '下午好!';
      return '晚上好!';
    },
    userInfo() {
       return JSON.parse(localStorage.getItem("userInfo"));

    },
  },
  mounted() {
    if (this.userInfo.role == 0) {
      this.$store.dispatch('app/getLogInfo', {
        pn: this.currentPage,
        size: this.pagesize,
      });
      this.generateSummary();
    } else if (this.userInfo.role == 1) {
      this.$store.dispatch('app/getSingerMusic');
      this.generateSummary();
      setTimeout(() => {
        const E = echarts.init(this.$refs.echarts);
        E.setOption({
          title: { text: '热门歌曲' },
          tooltip: {},
          legend: { data: ['播放量'] },
          xAxis: {
            data: this.singerMusicMessage.map((item) => item.musicName),
            axisLabel: {
              color: '#7c8893',
              fontSize: 14,
              interval: 0,
              formatter(params) {
                const len = 6, lines = Math.ceil(params.length / len);
                let str = '';
                for (let i = 0; i < lines; i++) {
                  str += params.substring(i * len, (i + 1) * len) + (i < lines - 1 ? '\n' : '');
                }
                return str;
              },
            },
            axisTick: { alignWithLabel: true },
          },
          yAxis: {},
          series: [
            {
              name: '播放量',
              type: 'bar',
              data: this.singerMusicMessage.map((item) => item.listenNumb),
              barWidth: 50,
              itemStyle: {
                color(params) {
                  const colors = ['#61a0a8', '#d48265', '#91c7ae', '#749f83', '#c4ccd3'];
                  return colors[params.dataIndex % colors.length];
                },
              },
            },
          ],
        });
      }, 1000);
    }
  },
  methods: {
    handleSizeChange(size) {
      this.pagesize = size;
      this.$store.dispatch('app/getLogInfo', {
        pn: this.currentPage,
        size: this.pagesize,
      });
    },
    handleCurrentChange(page) {
      this.currentPage = page;
      this.$store.dispatch('app/getLogInfo', {
        pn: this.currentPage,
        size: this.pagesize,
      });
    },

    async generateSummary() {
      try {
        const m = this.monitorData;
        const log = this.logList.records || [];
        const logs = log.slice(0, 5).map((item, i) =>
          `${i + 1}. ${item.userName} ${item.doSome || ''} ${item.musicName || ''}`
        ).join('\n');

        const content = `当前系统共注册用户 ${m.regUser} 人，歌手 ${m.regSinger} 位，歌曲数量 ${m.musicNumb} 首。\n最近部分用户行为如下：\n${logs}`;

        const isAdmin = this.userInfo.role === 0;
        const basePath = isAdmin ? '/admin' : '/singer';

        const postData = isAdmin
          ? { text: content }
          : { keyword: '' };

        const url = isAdmin
          ? `${basePath}/api/ark-summary`
          : `${basePath}/api/ark-summary/${this.currentPage}/${this.pagesize}`;

        const res = await axios.post(url, postData, {
          timeout:60000,//设置超时时间
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
          },
        });

        this.summaryText = res.data.choices?.[0]?.message?.content || '⚠️ 无返回内容';
        this.renderedSummary = marked(this.summaryText);
      } catch (err) {
        console.error('Ark 总结失败', err);
        this.renderedSummary = '<p style="color: red;">⚠️ Ark 报表生成失败</p>';
      }
    },



  },
};
</script>

<style lang="less" scoped>
.bread {
  margin-bottom: 20px;
}
.homeContainer {
  width: 100%;
  height: 100px;
  background-color: #fff;
  padding: 10px 15px;
  .headContainer {
    width: 100%;
    .sayHello {
      height: 60px;
      line-height: 60px;
      .headImage {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        margin: 0 30px 0 15px;
        border: 1px solid #43a6d8;
        vertical-align: baseline;
      }
      .welcome {
        display: inline-block;
        line-height: 1.5;
        p:first-child {
          font-size: 18px;
          font-weight: 500;
          margin-bottom: 10px;
        }
        p:last-child {
          font-weight: 10px;
          color: #b7b9ba;
        }
      }
    }
  }
}
.monitor {
  margin: 10px 20px;
  padding: 10px;
  padding-top: 0;
  .card {
    margin-top: 10px;
    text-align: center;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.5;
    span {
      display: block;
      color: rgb(138, 138, 138);
    }
  }
}
/deep/ .el-card__body {
  padding: 5px 10px;
}
.userLogs {
  margin: 10px 20px;
  padding: 10px;
  padding-top: 0;
  background-color: #fdfcfc;
  ul {
    margin-bottom: 10px;
    li {
      height: 47px;
      line-height: 47px;
      border-bottom: 1px solid #ebeef5;
    }
  }
  .el-pagination {
    margin-left: 200px;
  }
}
/deep/ .el-card .is-hover-shadow {
  background-color: rgb(250, 249, 249);
  border: 1px solid #ebeee2;
}
.listen {
  padding-top: 20px;
  margin: 25px 20px 0;
}
</style>
