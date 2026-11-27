<template>
  <div class="satisfaction-screen box-100">
    <div class="header-container">
      <div class="title-container">
        <i class="el-icon-data-board"></i>超低满意度用户监控大屏
      </div>
      <div class="right-container">
        <!-- <el-select v-model="option.city" placeholder="全省" size="mini" @change="changeCity" clearable>
          <el-option 
            v-for="item in cityList"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          ></el-option>
        </el-select> -->
        <el-button size="mini" type="primary" @click="reset"><i class="el-icon-refresh"></i> 刷新</el-button>

        <span class="update-time"><i class="el-icon-time"></i>最后更新：{{time}}</span>
      </div>
    </div>
    <div class="body-container">
      <div class="left-container">
        <div class="panel-container">
          <trend-line :option="option" />
        </div>
        <div class="panel-container">
          <ratio-pie :option="option" />
        </div>
        <div class="panel-container">
          <user-list-table :option="option" />
        </div>
      </div>
      <div class="center-container">
        <div class="panel-container box-100">
          <Map :option="option"/>
        </div>
      </div>
      <div class="right-container">
        <div class="panel-container">
          <user-change :option="option" />
        </div>
        <div class="panel-container">
          <top10-list :option="option" />
        </div>
        <div class="panel-container">
          <user-num-compare :option="option" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as USApi from "@/api/user-static"
import * as ComApi from "@/api/common"
import TrendLine from './components/trend-line.vue'
import RatioPie from './components/ratio-pie.vue'
import UserListTable from './components/user-list-table.vue'
import Map from './components/map.vue'
import UserChange from './components/user-change.vue'
import Top10List from './components/top10-list.vue'
import UserNumCompare from './components/user-num-compare.vue'
import moment from "moment";

export default {
  name: 'satisfaction-screen',
  data() {
    return {
      // 当前选中区域名称，默认浙江省
      option:{
        city:""
      },
      cityList:[],
      time:moment().format("YYYY-MM-DD HH:mm:ss")
    }
  },
  components: {

    TrendLine,
    RatioPie,
    UserListTable,
    Map,
    UserChange,
    Top10List,
    UserNumCompare,
    
    
  },
  
  methods: {
    async renderOption(){
      // await this.getDict();
    },
    async getDict(){
        // 调用超低满意用户明细接口，从最新名单中生成可筛选的区县选项。
        // await USApi.getUnsatisfiedListData().then(res => {
        //   const districts = [...new Set((res.data ?? []).map(item => item.district).filter(Boolean))];
        //   this.cityList = districts.map(district => ({ name:district, value:district }));
        //   this.option.city = "";
        // })

        await ComApi.getCity(moment().format("yyyy-MM-DD") ).then(res => {
          this.cityList = res.data ?? [];
          this.option.city = "";
        })
    }, 
    changeCity(){

    },
    reset(){
      this.option.city = "";
    },
    updateTime(){
      this.time = moment().format("YYYY-MM-DD HH:mm:ss")
    }
  },
  mounted(){
    this.renderOption();
  },
  watch:{
    "option.city":{
      handler(val,oldVal){
        this.updateTime();
      },
      deep:true
    }
  }
}
</script>

<style lang="less" scoped>

  .satisfaction-screen{
    background-color: #F0F2F5;
    .header-container{
      height: 50px;
      background-color: #fff;
      box-shadow: 0 1px 10px rgba(0,0,0,.1);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 16px;
      .title-container{
        i{
          margin-right: 8px;
          color:rgb(65,152,224);
        }
      }
      .right-container{
        .el-select{
          width: 90px;
          margin-right: 8px;
        }

        .el-button{
          padding: 7px 10px;
        }

        &>.update-time{
          font-size: 14px;
          color:#718297;
          i{
            color:#48BB78;
            margin: 0 8px;
          }
        }
      }
    }

    .body-container{
      height: calc(100% - 50px);
      padding: 16px;
      display: flex;
      justify-content: space-between;
      &>div{
        height: 100%;
      }

      .left-container , .right-container {
        width: calc(32% - 10px);
        .panel-container{
          height: calc(33.3% - 32px / 3);
        }

        .panel-container + .panel-container{
          margin-top:16px;
        }

        
      }

      .center-container {
        width: calc(36% - 12px);
        
      }

      .panel-container{
        background-color: #fff;
        border-radius: 8px;
        box-shadow: 0 0 4px rgba(0,0,0,.1);
      }
    }

  }

 

</style>
