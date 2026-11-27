<template>
  <div class="user-change box-100" v-loading="loading">
    <div class="panel-header">
      <span><i class="el-icon-s-operation "></i> 用户变化情况（周期）</span>
    </div>
    <div class="panel-body">
      <div 
        v-for="item in listData" 
        class="panel-item"
      >
        <div>{{item.name}}</div>
        <div :style="{ color:item.color }">{{item.count}}</div>
        <div :style="{ color:item.color }">
          <i :class="[item.type == 'up'? 'el-icon-top':'el-icon-bottom']"></i>
          {{item.percentage}}%
        </div>
      </div>
    </div>    
  </div>
</template>

<script>
import * as USApi from "@/api/user-static";
import * as echarts from "echarts";
import moment from "moment";
export default {
  name: 'user-change',
  data(){
    return {
      chartOption:{},
      listData:[
        {
          name:"新增用户",apiKey:"add-user",count:0,percentage:0,type:"up",color:"#E53F3F"
        },
        {
          name:"减少用户",apiKey:"add-user",count:0,percentage:0,type:"up",color:"#48BB78"
        },
        {
          name:"净增用户",apiKey:"add-user",count:0,percentage:0,type:"up",color:"#ED8A35"
        }
      ],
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
      this.queryTableData();
    },
    queryTableData(){
      let city = this.option.city;
      this.loading = true;
      USApi.getUserStaticChange(city).then(res => {
        this.loading = false;
        this.listData = this.listData.map(item => {
          let { percentage , count } = res.data.find(v => v.change_type == item.name);
          
          return {
            ...item , count:count , 
            percentage:Math.abs(percentage),
            type:count > 0 ? "up":"down"
          }
        })
      }).catch(err => {
        this.loading = false;
      })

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

  .user-change{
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
      padding:8px 0;
      display: flex;
      justify-content: space-between;
      .panel-item{
        background-color: #EDF8FC;
        width: calc(33.3% - 32px/3);
        border-radius: 4px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 24px;
        &>div:nth-child(1){
          color:#666767;
        }

        &>div:nth-child(2){
          font-size: 32px;
          font-weight: bold;
          margin:12px 0;
        }

        &>div:nth-child(3){
          // font-size: 12px;
        }
      }
    }
  }

</style>
