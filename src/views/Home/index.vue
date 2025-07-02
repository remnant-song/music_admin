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
    <!-- 首页展示（管理员登录） -->
    <div v-if="userInfo.role == 0">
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
            {{ index + 1 + ". " }}
            {{ item.userName }}
            <span v-if="item.doSome" style="color: #1890ff">{{
              item.doSome
            }}</span>
            <span v-if="item.musicName">{{ item.musicName }}</span>
            <span
              style="float: right; margin-right: 20px"
              v-if="item.createDate"
              >{{ item.createDate.split("T")[0] }}</span
            >
          </li>
        </ul>
        <!-- 分页 -->
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[5, 10, 20, 40]"
          :page-size="pagesize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="logList.total"
        >
        </el-pagination>
      </el-card>
    </div>
    <!-- 首页展示（歌手登录） -->
    <el-card class="listen" v-if="userInfo.role == 1">
      <div style="height: 300px" ref="echarts"></div>
    </el-card>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import * as echarts from "echarts";

export default {
  name: "",
  data() {
    return {
      currentPage: 1, //初始页
      pagesize: 5, //每页的数据
    };
  },
  computed: {
    ...mapGetters(["logList", "monitorData", "singerMusicMessage"]),
    getTimeState() {
      // 获取当前时间
      let timeNow = new Date();
      // 获取当前小时
      let hours = timeNow.getHours();
      // 设置默认文字
      let state = ``;
      // 判断当前时间段
      if (hours >= 0 && hours <= 10) {
        state = `早上好!`;
      } else if (hours > 10 && hours <= 14) {
        state = `中午好!`;
      } else if (hours > 14 && hours <= 18) {
        state = `下午好!`;
      } else if (hours > 18 && hours <= 24) {
        state = `晚上好!`;
      }
      return state;
    },
    userInfo() {
      return JSON.parse(localStorage.getItem("userInfo"));
    },
  },
  mounted() {
    if (this.userInfo.role == 0) {
      this.$store.dispatch("app/getLogInfo", {
        pn: this.currentPage,
        size: this.pagesize,
      });
    } else if (this.userInfo.role == 1) {
      this.$store.dispatch("app/getSingerMusic");
      setTimeout(() => {
        // 获取echarts图表
        var option = {
          title: {
            text: "热门歌曲",
          },
          tooltip: {},
          legend: {
            data: ["播放量"],
          },
          xAxis: {
            data: this.singerMusicMessage.map((item) => item.musicName),
            // x轴换行设置
            axisLabel: {
              show: true,
              textStyle: {
                color: "#000000",
                fontSize: "16",
              },
            },
            // x轴换行设置
            axisLabel: {
              color: "#7c8893",
              fontSize: 14,
              interval: 0,
              formatter: function (params) {
                var newParamsName = ""; // 最终拼接成的字符串
                var paramsNameNumber = params.length; // 实际标签的个数
                var provideNumber = 6; // 每行能显示的字的个数
                var rowNumber = Math.ceil(paramsNameNumber / provideNumber); // 换行的话，需要显示几行，向上取整
                /**
                 * 判断标签的个数是否大于规定的个数， 如果大于，则进行换行处理 如果不大于，即等于或小于，就返回原标签
                 */
                // 条件等同于rowNumber>1
                if (paramsNameNumber > provideNumber) {
                  /** 循环每一行,p表示行 */
                  for (var p = 0; p < rowNumber; p++) {
                    var tempStr = ""; // 表示每一次截取的字符串
                    var start = p * provideNumber; // 开始截取的位置
                    var end = start + provideNumber; // 结束截取的位置
                    // 此处特殊处理最后一行的索引值
                    if (p == rowNumber - 1) {
                      // 最后一次不换行
                      tempStr = params.substring(start, paramsNameNumber);
                    } else {
                      // 每一次拼接字符串并换行
                      tempStr = params.substring(start, end) + "\n";
                    }
                    newParamsName += tempStr; // 最终拼成的字符串
                  }
                } else {
                  // 将旧标签的值赋给新标签
                  newParamsName = params;
                }
                //将最终的字符串返回
                return newParamsName;
              },
            },
            axisTick: {
              alignWithLabel: true,
            },
          },
          yAxis: {},
          series: [
            {
              name: "播放量",
              type: "bar",
              data: this.singerMusicMessage.map((item) => item.listenNumb),
              //设置柱子的宽度
              barWidth: 50,
              //配置样式
              itemStyle: {
                //每个柱子的颜色即为colorList数组里的每一项，如果柱子数目多于colorList的长度，则柱子颜色循环使用该数组
                color: function (params) {
                  var colorList = [
                    "#61a0a8",
                    "#d48265",
                    "#91c7ae",
                    "#749f83",
                    "#c4ccd3",
                  ];
                  return colorList[params.dataIndex];
                },
                //鼠标悬停时：
                emphasis: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: "rgba(0, 0, 0, 0.5)",
                },
              },
            },
          ],
        };
        const E = echarts.init(this.$refs.echarts);
        E.setOption(option);
      }, 1000);
    }
  },
  methods: {
    // 每页条数发生变化时
    handleSizeChange(size) {
      this.pagesize = size;
      this.$store.dispatch("app/getLogInfo", {
        pn: this.currentPage,
        size: this.pagesize,
      });
    },
    // 当前页改变时
    handleCurrentChange(currentPage) {
      this.currentPage = currentPage;
      this.$store.dispatch("app/getLogInfo", {
        pn: this.currentPage,
        size: this.pagesize,
      });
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