<template>
    <div class="network-quality-statistics box-100 scroll-box">
        <el-scrollbar>
            <div class="display-list">
                <div 
                    v-for="item in blockList" 
                    :key="item.name"
                    class="display-list-item"
                >
                    <div class="item-title">
                        <span>{{item.name}}</span>
                        <i :class="[ 
                            item.compareChangeType == 'up' ? 'el-icon-top' : 
                            item.compareChangeType == 'down' ? 'el-icon-bottom' : '' ,
                            `color-${ item.compareChangeType }`
                        ]"></i>
                    </div>
                    <div class="item-value">{{item.value}}%</div>
                    <div class="item-footer">
                        <div :class="['item-compare-value',`color-${ item.compareChangeType }`]">
                            {{ item.compareChangeType == 'up' ? '+' : item.compareChangeType == 'down' ? '-' : '' }}{{item.compareValue}}%
                        </div>
                        <div class="item-compare-index-name">{{item.compareIndexName}}</div>
                    </div>
                </div>      
            </div>

            <!-- <div class="network-trend">
                <div class="network-trend-title">
                    <div class="title">网络质量趋势</div>
                    <div class="right-panel">
                        <div class="tab-container">
                            <div 
                                v-for="item in chartType.option"
                                :class="['tab-item',{ 'is-actived':item.value == chartType.value }]"
                                @click="buttonFunc('change-chart-type',item)"
                            >
                                {{item.name}}
                            </div>
                        </div>    
                    </div>
                </div>
                <div class="network-trend-content">
                    <common-chart ref="chart" :option="chartOption"></common-chart>
                </div>        
            </div>     -->

            <div class="table-container">
                <div class="form-container">
                    <zcp-form 
                        ref="zcp-form" 
                        :option="ListForm"
                        @changeElem="changeElem"
                    >
                        <template slot="todo">
                            <el-button type="primary" @click="search" size="small" >查询</el-button>
                        </template>    
                    </zcp-form>
                </div>
                <div class="table-content">
                    <zcp-table 
                        ref="zcp-table" 
                        :option="ListTable"
                        @handleFunc="handleFunc"
                        @buttonFunc="buttonFunc"
                    >
                        <template slot="network_quality_satisfaction_reason" slot-scope="scope">
                            <el-button type="text" @click="buttonFunc('network_quality_satisfaction_reason',scope.row)">详情</el-button>
                        </template>
                    </zcp-table>
                </div>        
            </div>  

        </el-scrollbar> 

        <el-dialog  
            :title="dialogCfg.title"
            :visible.sync="dialogCfg.visible"
            :custom-class="`${dialogCfg.class}`"
            append-to-body
        >
            <components 
                v-if="dialogCfg.visible"
                :is="dialogCfg.componentName" 
                :row="dialogCfg.row"
                @close="close"
            ></components>
        </el-dialog>           
    </div>    
</template>


<script>

    import moment from "moment";
    import { getBlockList , queryListForm , queryListTable } from "./config.js"
    import { checkScore } from "../satisfaction/config.js"
    import * as NqsApi from "@/api/network-quality-statistics";
    import * as ComApi from "@/api/common"
    import { mockExtendDates, mockGetApiDate } from "@/utils/mock-date"; // 【临时 mock】后续需修改（替换原 formatApiDate 直传日期的写法）
    import { removeToken } from "@/utils/auth";

    export default {

        data(){

            return {
                blockList:getBlockList(),
                chartType:{
                    value:"bar",
                    option:[
                        { name:"柱状图" , value:"bar" },
                        { name:"折线图" , value:"line" },
                    ]
                },
                chartOption:{},
                ListForm:queryListForm(this),
                ListTable:queryListTable(this),
                dialogCfg:{
                    title:"",
                    visible:false,
                    class:"",
                    componentName:"",
                    row:{}
                },
                startDate:"",
                availableDates:[],
                // 【临时 mock】原始可选日期，配合 mockGetApiDate 使用，后续需修改
                realAvailableDates:[]

            }
        
        },
        components:{
            "satisfaction-detail":() => import("./satisfaction-detail")
        },
        methods:{
            async renderOption(){
                const hasAvailableDate = await this.initAvailableDates();
                if (!hasAvailableDate) return;

                this.getBlockData();
                await this.getDict();
                this.search();
                // this.queryChartData();
            },
            async initAvailableDates(){
                const res = await ComApi.getAvailableDates();
                const dates = Array.isArray(res?.data)
                    ? res.data
                        .map(date => String(date))
                        .filter(date => /^\d{8}$/.test(date))
                        .sort()
                    : [];

                this.availableDates = [...new Set(dates)];

                // 【临时 mock】保存原始可选日期并在其后追加 4 个假日期；后续数据追上后需修改/还原
                this.realAvailableDates = [...this.availableDates];
                this.availableDates = mockExtendDates(this.availableDates);

                if (this.availableDates.length === 0) {
                    this.$message.warning("暂无可查询日期");
                    return false;
                }

                const latestDate = this.availableDates[this.availableDates.length - 1];
                const dateValue = moment(latestDate, "YYYYMMDD").format("YYYY-MM-DD");
                this.$refs["zcp-form"].setFormOption([
                    { code:"date", value:dateValue }
                ]);

                return true;
            },
            // 【临时 mock】返回映射后的真实后端日期（假日期 F → F-4 天，不在原始可选列表则取最早一天），后续需修改，详见 src/utils/mock-date.js
            getApiDate(){
                const formData = this.$refs["zcp-form"]?.getFormData() ?? {};
                return mockGetApiDate(formData.date, this.realAvailableDates);
            },
            async getDict(){
                // 调用城市列表接口，按网络质量统计日期刷新地市选项。
                await ComApi.getCity(this.getApiDate()).then(res => {
                    this.$refs["zcp-form"].setFormOption([
                        { code:"city" , option:res.data ?? [] , value:"杭州市" }
                    ])
                })
            },
            getBlockData(){
                // 调用网络质量区块统计接口，刷新顶部三个统计指标。
                NqsApi.getBlockList().then(res => {
                    this.blockList = this.blockList.map(item =>({
                        item , ...res?.data?.find(v => v.name == item.name)
                    }))
                })
            },
            search(){

                this.ListTable.pagination.pageIndex = 1;
                this.queryListTableData();
            },
            queryListTableData(){

                let formData = this.$refs["zcp-form"]?.getFormData() ?? {};

                let { pageIndex , pageRowSize } = this.ListTable.pagination;

                let userId = formData.userId;
                let city = formData.city;

                let { beginScore , endScore } = formData;

                if(!(beginScore === "" && endScore === "")){
                    if(!checkScore(beginScore,"满意度开始分数").success){
                        this.$message.error(checkScore(beginScore,"满意度开始分数").message);
                        return;
                    }

                    if(!checkScore(endScore,"满意度结束分数").success){
                        this.$message.error(checkScore(endScore,"满意度结束分数").message);
                        return;
                    }

                    if(beginScore > endScore){
                        this.$message.error("满意度开始分数需小于等于满意度结束分数");
                        return;
                    }
                };

                this.ListTable.pagination.show = !userId;

                let params = {
                    datetime_str:this.getApiDate(),
                    userId,
                    city,
                    pageIndex,
                    pageRowSize,
                    beginScore:beginScore === "" ? undefined : beginScore,
                    endScore:endScore === "" ? undefined : endScore
                };

                this.tableLoading = true;

                // this.ListTable.data = [{
                //     installation_service_satisfaction:1,
                //     network_quality_satisfaction:2,
                //     installation_service_satisfaction_reason:"原因1",
                //     network_quality_satisfaction_reason:"原因2",
                // }];

                // 调用网络质量用户分页接口，刷新表格及总数。
                NqsApi.getListTableData({ ...params }).then(res => {
                    this.tableLoading = false;
                    this.ListTable.data = (res?.data?.list ?? []);
                    // this.ListTable.data = [{customerAccount:"hzyha86605273",city:"杭州市",date:"2025-12-08",score:"9.0"}];
                    this.ListTable.pagination.total = (res?.data?.total ?? 0);
                })

            },
            
            changeElem(code , value ){

                if(code == "date"){
                    this.getDict();
                }
               
            },
            handleFunc(type,val){

                if (["handleSizeChange","handleCurrentChange"].includes(type))  
                  this.queryListTableData();
            },
            queryChartData(){
                this.renderChart([]);
            },
            renderChart(data){

                let chartType = this.chartType.value;
                // let data = Array.from({ length:10 },(v,i) => ({
                //     name:`${i + 1}月`, value:Math.floor(Math.random() * 80 + 20)
                // }) )

                let option = {
                    grid:{
                        left:50,
                        right:50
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
                            data: data.map(item => item.value),
                            type: chartType,
                            barWidth:40
                        }
                    ]
                }
                this.chartOption = option
            },
            buttonFunc(type , row){
                let option = {
                    'change-chart-type':() => {
                        this.chartType.value = row.value;
                        this.queryChartData();
                    },
                    "installation_service_satisfaction_reason":() => {
                        this.dialogCfg.visible = true;
                        this.dialogCfg.title = "装维服务根因溯源";
                        this.dialogCfg.componentName = "satisfaction-detail";
                        this.dialogCfg.class = "satisfaction-detail-dialog";
                        this.dialogCfg.row = { optType:"installation_service_satisfaction" , ...row };
                    },
                    "network_quality_satisfaction_reason":() => {
                        this.dialogCfg.visible = true;
                        this.dialogCfg.title = "网络质量根因溯源";
                        this.dialogCfg.componentName = "satisfaction-detail";
                        this.dialogCfg.class = "satisfaction-detail-dialog";
                        this.dialogCfg.row = { datetime_str:this.getApiDate(), ...row };
                    }
                };

                option[type] && option[type]();
            }
        },
        mounted(){
            this.renderOption();
        }


    }

</script>

<style lang="less" scoped>
    .network-quality-statistics{
        // padding: 16px;
        background-color: #FAFBFD;
      
        /deep/.el-scrollbar{
            .el-scrollbar__view{
                padding: 16px;
            }
        }

        .display-list{
            display:flex;
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            .color-up{
                color:#42B884;
            }
            .color-down{
                color:#F56C6C;
            }
            .display-list-item{
                width: calc(33.3% - 12px);
                box-shadow: 0px 0px  6px rgba(0,0,0,.1);
                padding: 16px;
                border-radius: 4px;
                .item-title{
                    font-size: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    i{
                        font-size: 16px;
                    }
                }
                .item-value{
                    font-size:24px;
                    font-weight: bold;
                    margin:8px 0;
                }
                .item-footer{
                    display: flex;
                    align-items: center;
                    font-size: 14px;
                    .item-compare-index-name{
                        margin-left: 8px;
                        color:#909399;
                    }
                }
            }
        }


        .network-trend{
            height: 400px;
            box-shadow: 0 0 6px rgba(0,0,0,.1);
            margin-top: 20px;
            border-radius: 4px;
            padding: 16px;
            .network-trend-title{
                display: flex;
                align-items: center;
                justify-content: space-between;
                height: 32px;
                .tab-container{
                    display: flex;
                    .tab-item{
                        margin-right: 8px;
                        border:1px solid #909399;
                        font-size: 12px;
                        padding: 6px 10px;
                        border-radius: 4px;
                        cursor: pointer;
                        &:hover,&.is-actived{
                            color:#409EFF;
                            border:1px solid #409EFF;
                        }
                    }
                }
            }
            .network-trend-content{
                height: 368px;
            }
        }

        .table-container{
            box-shadow: 0 0 6px rgba(0,0,0,.1);
            margin-top: 20px;
            border-radius: 4px;
            padding: 16px;
            background-color: #fff;
            .form-container{
                height: 48px;
            }
        }
    }
</style>


<style lang="less" >

    .satisfaction-detail-dialog{
        width:90%;
        height: min(760px, 90vh);
        margin-top: 5vh !important;
        margin-bottom:5vh !important;
        display:flex;
        flex-direction:column;

        .el-dialog__header{
            flex:none;
            padding:14px 20px 12px !important;
            border-bottom:1px solid #ebeef5;
        }

        .el-dialog__body{
            flex:1;
            min-height:0;
            height:auto !important;
            overflow:hidden;
        }
    }
</style>
