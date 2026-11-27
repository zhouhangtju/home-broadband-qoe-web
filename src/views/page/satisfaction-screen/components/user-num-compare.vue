<template>
  <div class="user-num-compare box-100" v-loading="loading">
    <div class="panel-header">
      <span><i class="el-icon-s-data"></i> 超低满用户数量</span>
      <!-- <div class="tab-list">
        <div 
          v-for="item in tabList.option"
          :class="['tab-item',{ 'is-actived':item.value == tabList.value }]"
          @click="clickTab(item)"
        >{{item.name}}</div>
      </div> -->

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
export default {
  name: 'user-num-compare',
  data(){
    return {
      tabList:{
        value:"1",
        option:[
          {name:"用户数",value:"1"},
          {name:"原因分布",value:"2"},
        ]
      },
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
      this.queryChartData();
    },
    queryChartData(){
      let city = this.option.city;
      this.loading = true;
      USApi.getUserNumCompare(city).then(res => {
        this.loading = false;
        let data = (res.data ?? []).map(item => ({
          ...item , name:item.static_type , value:item.count
        }));
        this.renderChartOption(data);
      }).catch(err => {
        this.loading = false;
      })
    },
    renderChartOption(data){
      let color = ["#9F7AEA","#4299E1"];

      let option = {
        grid:{
          left:60,
          bottom:32,
          top:32,
          right:16
          
        },
        xAxis: {
          type: 'category',
          data: data.map(item => item.name)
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
            name:"用户数量",
            data: data.map((item,index) => ({
              value:item.value,
              itemStyle:{
                color:color[index]
              }
            })),
            type: 'bar',
            barWidth:40,
            label:{
              show:true,
              position:"top"
            }
          }
        ]
      };


      this.chartOption = option;
    },
    clickTab(item){
      this.tabList.value = item.value;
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

  .user-num-compare{
    padding: 8px 16px;
    .panel-header{
      height: 32px;
      display: flex;
      align-items: center;
      justify-content:space-between;
      i{
        color:#4299E1;
      }
      .tab-list{
        display: flex;
        .tab-item{
          padding: 0 4px;
          font-size: 12px;
          height: 24px;
          line-height: 24px;
          cursor: pointer;
          &.is-actived{
            border-bottom: 1px solid rgb(65,152,224);
          }
        }
      }
    }
    .panel-body{
      height: calc(100% - 32px);
    }
  }

</style>
