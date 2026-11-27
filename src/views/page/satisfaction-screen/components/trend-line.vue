<template>
  <div class="compare-bar box-100" v-loading="loading">
    <div class="panel-header">
      <span><i class="el-icon-s-data"></i> 超低满用户趋势图</span>
      <span>近30天</span>
    </div>
    <div class="panel-body">
      <common-chart :option="chartOption" />
    </div>
  </div>
</template>

<script>
import * as USApi from "@/api/user-static";
import * as echarts from "echarts";
import moment from "moment";
import { mockExtendTrendData } from "@/utils/mock-date"; // 【临时 mock】后续需修改
export default {
  name: 'compare-bar',
  data(){
    return {
      chartOption:{},
      loading:false,
    }
  },
  props: { 
    option:{
      type:String,
      default:() => ""
    }
  },
  computed: {
    
  },
  methods:{
    renderOption(){
      this.getTrendLineData();
      
    },
    getTrendLineData(){
      let city = this.option.city ?? "";
      this.loading = true;
      USApi.getTrendLineData(city).then(res => {
        this.loading = false;
        let data = res.data ?? [];
        // 【临时 mock】趋势 x 轴追加 4 个假日期点（值取 F-4 那天值，不足取最早一天值）；后续数据追上后需修改
        data = mockExtendTrendData(data);
        this.renderChartOption(data);
      }).catch(err => {
        this.loading = false;
      })
    },
    renderChartOption(data){


      let option = {
        grid:{
          left:40,
          bottom:32,
          top:32,
          right:16
          
        },
        xAxis: {
          type: 'category',
          data: data.map(item => item.date)
        },
        yAxis: {
          type: 'value'
        },
        tooltip: {
            trigger: "axis",
            axisPointer: {
                type: 'shadow'
            },
            confine:true,

        },
        series: [
          {
            name:"超低满用户",
            data: data.map(item => item.count),
            type: 'line',
            markPoint: {
              data: [
                { type: 'max', name: 'Max' ,itemStyle:{ color:"#E53F3D" }},
                // { type: 'min', name: 'Min' }
              ],
              symbolSize:30
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: 'rgba(65,152,224,0.56)'
                },
                {
                  offset: 1,
                  color: 'rgba(65,152,224,0.0)'
                }
              ])
            }
          }
        ]
      };


      this.chartOption = option;
    }
  },
  mounted(){
    this.renderOption();
  },
  watch:{
    "option.city":{
      handler(val,oldVal){
        this.renderOption();
      },
      deep:true
    }
  }
}
</script>

<style lang="less" scoped>

  .compare-bar{
    padding: 8px 16px;
    .panel-header{
      height: 32px;
      display: flex;
      align-items: center;
      justify-content:space-between;
      i{
        color:#4299E1;
      }
      &>span:nth-child(2){
        font-size: 12px;
        color:#c0c0c0;
      }
    }
    .panel-body{
      height: calc(100% - 32px);
    }
  }

</style>
