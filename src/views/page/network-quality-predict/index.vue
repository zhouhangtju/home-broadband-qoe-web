<template>
    <div class="network-quality-predict box-100  scroll-box">
        <el-scrollbar>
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

        
                
            <!-- <div class="network-score">
                <div class="network-score-title">
                    <div class="title">网络质量得分</div>
                </div>
                <div class="network-score-content">
                    <common-chart ref="chart" :option="chartOption"></common-chart>
                </div>        
            </div>     -->

            <div class="table-container">
                
                <div class="table-content">
                    <zcp-table 
                        ref="zcp-table" 
                        :option="ListTable"
                        @handleFunc="handleFunc"
                        @buttonFunc="buttonFunc"
                    >
                        <template slot="todo" slot-scope="scope">
                            <el-button type="text" @click="buttonFunc('lookup',scope.row)" size="mini">查看</el-button>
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
    import {  queryListForm , queryListTable } from "./config.js"
    import * as NQPApi from "@/api/network-quality-predict";
    import * as ComApi from "@/api/common"
    import { mockExtendDates, mockGetApiDate } from "@/utils/mock-date"; // 【临时 mock】后续需修改（替换原 formatApiDate 直传日期的写法）
    import { removeToken } from "@/utils/auth";

    export default {

        data(){

            return {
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
                availableDates:[],
                // 【临时 mock】原始可选日期，配合 mockGetApiDate 使用，后续需修改
                realAvailableDates:[]

            }
        
        },
        components:{
            'predict-detail':() => import("./detail")
        },
        methods:{
            async renderOption(){
                const hasAvailableDate = await this.initAvailableDates();
                if (!hasAvailableDate) return;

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
                // 调用城市列表接口，按预测批次日期刷新地市选项。
                await ComApi.getCity(this.getApiDate()).then(res => {
                    this.$refs["zcp-form"].setFormOption([
                        { code:"city" , option:res.data ?? [] }
                    ]);
                    this.getDistrict();
                })
            },
            getDistrict(){
                let { city } = this.$refs["zcp-form"].getFormData();
                if (!city) {
                    this.$refs["zcp-form"].setFormOption([{ code:"district", option:[], value:"" }]);
                    return;
                }
                // 调用区县列表接口，根据当前预测批次和地市刷新区县选项。
                ComApi.getDistrict(this.getApiDate(), city).then(res => {
                    this.$refs["zcp-form"].setFormOption([
                        { code:"district" , option:(res.data ?? []).map(item => ({
                            name:item , value:item
                        })) , value:"" }
                    ])
                })
            },
            search(){
                this.ListTable.pagination.pageIndex = 1;
                this.queryListTableData();
            },
            queryListTableData(){

                let formData = this.$refs["zcp-form"]?.getFormData() ?? {};

                let { pageIndex , pageRowSize } = this.ListTable.pagination;

                let params = {
                    ...formData,
                    datetime:this.getApiDate(), // 【临时 mock】假日期映射为真实日期，后续需修改
                    pageIndex,
                    pageRowSize
                };
                delete params.date;

                this.tableLoading = true;

                // this.ListTable.data = [{
                //     installation_service_satisfaction:1,
                //     network_quality_satisfaction:2,
                //     installation_service_satisfaction_reason:"原因1",
                //     network_quality_satisfaction_reason:"原因2",
                // }];

                // 调用预测用户名单接口，刷新当前批次的分页名单。
                NQPApi.getPredicedUserInfo({ ...params }).then(res => {
                    this.tableLoading = false;
                    this.ListTable.data = (res?.data?.list ?? []);
                    this.ListTable.pagination.total = (res?.data?.total ?? 0);
                })

            },
            
            changeElem(code ,val){
                if(code == "city"){
                    this.getDistrict();
                }
                if(code == "date"){
                    this.getDict();
                }
               
            },
            handleFunc(type,val){

                if (["handleSizeChange","handleCurrentChange"].includes(type))  
                  this.queryListTableData();
            },
            // queryChartData(){
            //     let formData = this.$refs["zcp-form"]?.getFormData() ?? {};

            //     NQPApi.getNetworkQualityScore({ ...formData }).then(res => {
            //         let data = res.data ?? [];
            //         this.renderChart(data); 
            //     })

            //     //   this.renderChart([]); 
                
            // },
            renderChart(data){

                // data = Array.from({ length:10 },(v,i) => ({
                //     name:`类别${i + 1}`, 
                //     value:Math.floor(Math.random() * 40 + 20)
                // }) )

                let option = {
                    grid:{
                        left:50,
                        right:50
                    },
                    tooltip: {
                        confine:true,
                        formatter:'{b}：{a} {c} 占比（{d}%）'
                    },
                    legend:{
                        bottom:0
                    },
                    series: [
                        
                        {
                            name:"得分",
                            data: data,
                            type: "pie",
                            radius:"50%",
                            label:{
                                // formatter:(params)=>{
                                //     let { name , value , percent} = params;
                                //     return `${name}：${value}（${percent}%）`
                                // }
                            }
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
                        this.dialogCfg.row = { datetime:this.getApiDate(), ...row };
                    },
                    "lookup":() => {
                        this.dialogCfg.visible = true;
                        this.dialogCfg.title = "网络质量预测";
                        this.dialogCfg.componentName = "predict-detail";
                        this.dialogCfg.class = "satisfaction-detail-dialog";
                        this.dialogCfg.row = { datetime:this.getApiDate(), ...row }; // 【临时 mock】假日期映射为真实日期，后续需修改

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
    .network-quality-predict{
        padding: 16px;
        background-color: #FAFBFD;
      
        /deep/.el-scrollbar{
            .el-scrollbar__view{
                padding: 16px;
            }
        }

    
        .form-container{
            height: 48px;
        }

        // .section-container{
        //     height: 500px;
        //     display: flex;
        //     justify-content:space-between;
        //     align-items: center;
        //      background-color: #fff;
        .network-score{
            height: 500px;
            box-shadow: 0 0 6px rgba(0,0,0,.1);
            margin-top: 8px;
            border-radius: 4px;
            padding: 16px;
            // width: 500px;
            .network-score-title{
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
            .network-score-content{
                height: calc(100% - 32px);
            }
        }

        .table-container{
            // height: 500px;
            // width: calc(100% - 520px);
            box-shadow: 0 0 6px rgba(0,0,0,.1);
            border-radius: 4px;
            padding: 16px;
            background-color: #fff;
            
        }

        // }
        
    }
</style>


<style lang="less" >

    .satisfaction-detail-dialog{
        width: 90%;
        height: 90vh;
        margin-top: 5vh !important;
        margin-bottom:5vh !important;

        .el-dialog__header{
            padding:14px 20px 12px !important;
            border-bottom:1px solid #ebeef5;
        }
    }
</style>
