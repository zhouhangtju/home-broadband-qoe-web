<template>
  <div class="user-list-table box-100" v-loading="loading">
    <div class="panel-header">
      <span><i class="el-icon-s-operation "></i> 超低满用户明细</span>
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
import * as echarts from "echarts";
import moment from "moment";
import * as USApi from "@/api/user-static";
export default {
  name: 'user-list-table',
  data(){
    return {
      chartOption:{},
      ListTable:{
        border:false,
        align:"left",
        header:[
          {
              name:"用户ID",
              code:"user_id"
          },
          {
              name:"地市",
              code:"district",
          },
          {
              name:"首次出现日期",
              code:"first_appear_date"
          },
          {
              name:"网络低满概率",
              code:"score",
              width:120
          },
          // {
          //     name:"状态",
          //     code:"status",
          //     type:"custom",
          //     mWidth:""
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

      let city = this.option.city ?? "";
      this.loading = true;
      USApi.getUnsatisfiedListData(city).then(res => {
        this.loading = false;
        this.ListTable.data = res.data ?? []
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

  .user-list-table{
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
