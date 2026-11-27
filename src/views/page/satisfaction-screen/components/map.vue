<template>
  <div class="compare-bar box-100">
    <div class="panel-header">
      <span><i class="el-icon-s-data"></i> 浙江省超低满用户分布</span>
      <span>总计：{{num}}人</span>
    </div>
    <div class="panel-body">
      <common-chart :option="chartOption" @mousedown="mouseDownChart"/>
    </div>
    <div class="legend-container">
      <div v-for="item in legendList" class="legend-item">
        <div class="legend-icon" :style="{ backgroundColor:item.color }"></div> 
        <div>{{item.name}}</div>
      </div>
    </div>
  </div>
</template>

<script>
import * as USApi from "@/api/user-static";
import * as echarts from "echarts";
import moment from "moment";
import zhejiang from '@/config/mapjson/zhejiang.json';

export default {
  name: 'map',
  data(){
    return {
      chartOption:{},
      num:0,
      cacheData:{},
      legendList:[
        { name:"0-50人" , color:"#E8F4F9" },
        { name:"51-100人" , color:"#BEE3F9" },
        { name:"101-150人" , color:"#7ED3FC" },
        { name:"151-200人" , color:"#38BEF8" },
        { name:"200人以上" , color:"#0CA5EA" },
      ]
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
      echarts.registerMap("zhejiang",zhejiang);
      this.getChartData();
    },
    getChartData(){
      let city = this.option.city;
      USApi.getMapData(city).then(res => {
        let data = (res.data ?? []).map(item => ({
          ...item , name:item.district , value:item.count
        }));
        
        this.num = data.reduce((pre,next) => pre * 1 + next.value * 1, 0)
        this.cacheData = data;
        this.renderChart(data);
      })
    },
    getColor(num){
      if(num >= 0 && num <= 50){
        return "#E8F4F9";
      }else if(num > 50 && num <= 100){
        return "#BEE3F9"
      }else if(num > 100 && num <= 150){
        return "#7ED3FC"
      }else if(num > 150 && num <= 200){
        return "#38BEF8"
      }else{
        return "#0CA5EA"
      }
    },
    renderChart(data){

      let option = {
          geo:{
            map:"zhejiang",
            label:{
              show:false,
              formatter:(val) => {
                let num = data.find(item => item.name == val.name)?.value ?? 0;
                return val.name + "\n" + num + "人"
              }
            },
            // regions:data.map(item => ({
            //   name:item.name ,
            //   selected: item.name == this.option.city,
            //   itemStyle:{
            //     areaColor:item.name == this.option.city ? "#fcaf41" : this.getColor(item.value)
            //   }
            // }))
          },
          series:[
            {
              type: 'map',
              map:"zhejiang",
              data: data.map(item => ({
                name:item.name ,
                value:item.value,
                selected: item.name == this.option.city,
                itemStyle:{
                  areaColor:item.name == this.option.city ? "#fcaf41" : this.getColor(item.value)
                }
              })),
              label:{
                show:true,
                formatter:(val) => {
                  let num = data.find(item => item.name == val.name)?.value ?? 0;
                  return val.name + "\n" + num + "人"
                }
              },
            }
          ]
      };
      this.chartOption = option;
    },
    mouseDownChart(params){
      // 地图展示的是地市，筛选口径是区县，因此点击地图不改变区县筛选条件。
    }
  },
  mounted(){
    this.renderOption();
  },
  watch:{
    "option.city":{
      handler(val,oldVal){
        let data = this.cacheData;
        this.renderChart(data);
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
    .legend-container{
      position: absolute;
      bottom: 16px;
      display: flex;
      font-size: 12px;
      align-items: center;
      .legend-item{
        display: flex;
        margin-right: 8px;
        align-items: center;
        .legend-icon{
          width: 12px;
          height: 12px;
          border-radius: 4px;
          margin-right: 4px;
        }
      }
    }
  }

</style>
