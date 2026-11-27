<template>
  <div class="top10-list box-100" v-loading="loading">
    <div class="panel-header">
      <span><i class="el-icon-s-operation "></i> 频繁超低满用户清单（Top10）</span>
      <!-- <span>最近10条</span> -->
    </div>
    <div class="panel-body">
      <zcp-table
        :option="ListTable"
      > 
        <template slot="status" slot-scope="scope">
          <div :class="['status-tag',
            scope.row.status == '重点关注' ? 'status-1' :
            scope.row.status == '待跟进' ? 'status-2' :
            scope.row.status == '已解决' ? 'status-3' : ''
          ]">{{scope.row.status}}</div>
        </template>
      </zcp-table>
    </div>
  </div>
</template>

<script>
import * as USApi from "@/api/user-static";
import * as echarts from "echarts";
import moment from "moment";
export default {
  name: 'top10-list',
  data(){
    return {
      chartOption:{},
      ListTable:{
        border:false,
        align:"left",
        header:[
          {
              name:"用户ID",
              code:"user_id",
              // width:80
          },
          {
              name:"地市",
              code:"district",
              // width:80
          },
          {
              name:"不满意数量",
              code:"unsatisfied_count",
              // width:120
          },
          {
              name:"平均网络低满概率",
              code:"avg_score",
              // width:120
          },
          // {
          //     name:"重点标记",
          //     code:"status",
          //     type:"custom",
          //     width:""
          // },
        ],
        data:[],
        pagination:{
          show:false,
          position:"right",
          pageIndex:1,
          pageRowSize:10,
          total:0
        },
        
        
      },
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
      USApi.getTop10Data(city).then(res => {
        this.loading = false;
        this.ListTable.data =  res?.data?.top_users ?? [];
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

  .top10-list{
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
      padding-top:4px;
      /deep/.zcp-table{
        .status-tag{
          font-size: 12px;
          width: fit-content;
          padding: 0 6px;
          border-radius: 4px;
          line-height: 24px;
          &.status-1{
            background-color: #FFF5F5;
            color:#E95251;
          }
          &.status-2{
            background-color: #FFFAF0;
            color:#ED8A36;
          }
          &.status-3{
            font-weight: bold;
          }
        }
      }
    }
  }

</style>
