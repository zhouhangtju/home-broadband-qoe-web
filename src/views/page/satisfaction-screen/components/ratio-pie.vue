<template>
  <div class="ratio-pie box-100" v-loading="loading">
    <div class="panel-header">
      <span><i class="el-icon-s-data"></i> 用户占比</span>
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
  name: 'ratio-pie',
  data(){
    return {
      tabList:{
        value:"1",
        option:[
          {name:"总体",value:"1"},
          {name:"细分",value:"2"},
        ]
      },
      chartOption:{},
      loading:false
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
      
      this.getChartData();
      this.renderChartOption();
    },
    getChartData(){
      let city = this.option.city ?? "";
      this.loading = true;
      USApi.getSatisfactionAnalysisData(city).then(res => {
        this.loading = false;
        let data = (res.data ?? []).map(item => ({
          ...item,
          name:item.satisfaction , value:item.percentage
        }));
        this.renderChartOption(data);
      }).catch(err => {
        this.loading = false;
      })
    },
    renderChartOption(data){
      let color = ["#4299E1","#9F7AEA","#36B2AC"];
      // let defaultData = [
      //   { name:"产品体验问题",color:"#4299E1",value:0  , apiKey:"" },
      //   { name:"服务响应问题",color:"#9F7AEA",value:0  } ,
      //   { name:"价格感知问题",color:"#36B2AC",value:0  },
      // ];



      let option = {
        tooltip: {
          trigger: 'item',
          formatter :'{a}<br />{b}：{c}（{d}%）'
        },
        legend: {
          orient: 'vertical',
          right:0,
          bottom:16

        },
        series: [
          {
            name: '用户占比',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
           
            itemStyle: {
              borderRadius: 4
            },
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            data: [
              ...data.map((item,index) => ({
                ...item , itemStyle:{
                  color:color[index]  ,
                  borderColor: '#fff',
                  borderWidth: 2
                }
              }))
            ]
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

  .ratio-pie{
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
