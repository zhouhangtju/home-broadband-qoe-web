<template>
    <div class="satisfaction box-100 scroll-box">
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
            
            <div class="city-satisfaction">
                <div class="city-satisfaction-title">
                    <div class="title">地市满意度</div>
                </div>
                <div class="city-satisfaction-content">
                    <common-chart ref="chart" :option="chartOption"></common-chart>
                </div>        
            </div>    

            <div class="table-container">
                
                <div class="table-content">
                    <zcp-table 
                        ref="zcp-table" 
                        :option="ListTable"
                        @handleFunc="handleFunc"
                        @buttonFunc="buttonFunc"
                    ></zcp-table>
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
    import { queryListForm , queryListTable , checkScore } from "./config.js"
    import * as SFApi from "@/api/satisfaction";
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

                await this.getDict();
                this.search();
              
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
                // 调用城市列表接口，按当前查询日期刷新可选城市。
                await ComApi.getCity(this.getApiDate()).then(res => {
                    this.$refs["zcp-form"].setFormOption([
                        { code:"city" , option:res.data ?? [] , value:"杭州市" }
                    ])
                })
            },
            search(){
                this.ListTable.pagination.pageIndex = 1;
                this.queryListTableData();
                  this.queryChartData();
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

                // 调用满意度用户分页接口，刷新表格及总数。
                SFApi.getListTableData({ ...params }).then(res => {
                    this.tableLoading = false;
                    this.ListTable.data = (res?.data?.list ?? []);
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
              
                let formData = this.$refs["zcp-form"]?.getFormData() ?? {};


                let city = formData.city;
                let params = { datetime_str:this.getApiDate(), city };

                // 调用地市满意度计数接口，刷新各区县满意/不满意柱状图。
                SFApi.getCitySatisfaction(params).then(res => {
                    let data = res.data ?? [];
                    this.renderChart(data); 
                })

                //   this.renderChart([]); 
                
            },
            renderChart(data){

                // data = Array.from({ length:10 },(v,i) => ({
                //     name:`区${i + 1}`, 
                //     satisfied:Math.floor(Math.random() * 40 + 20),
                //     unsatisfied:Math.floor(Math.random() * 20 + 20),
                // }) )

                let option = {
                    grid:{
                        left:50,
                        right:50,
                        top:30,
                        bottom:100
                    },
                    xAxis: {
                        type: 'category',
                        data: data.map(item => item.district),
                        axisLabel:{
                            interval:0
                        }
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
                        formatter:(params) => {
                            return `
                                <div style=" font-size:16px;">${params[0].name}</div>
                                ${
                                    params.map((item,index) => `
                                        <div style="display:flex;align-items:center; margin-top:8px; font-size:16px;">
                                            ${item.marker}
                                            <div style="width:80px;margin-left:8px;">${item.seriesName}</div>
                                            <div>${item.value}，占比：（${(params[index].value / (params[0].value + params[1].value) * 100).toFixed(2)}%）</div>
                                        </div>
                                    `).join("")
                                }
                            `
                        }
                    },
                    
                    dataZoom:[
                        { start:0 , end:data.length == 0 ? 100 : Math.min((20 / data.length) * 100 , 100) , bottom:40 }
                    ],
                    series: [
                        
                        {
                            name:"不满意度",
                            data: data.map(item => item.badCount),
                            type: "bar",
                            barWidth:20,
                            stack:"a"
                        },
                        {   
                            name:"满意度",
                            data: data.map(item => item.goodCount),
                            type: "bar",
                            barWidth:20,
                            stack:"a",
                            // label:{
                            //     show:true,
                            //     position:"top",
                            //     formatter:(params)=> {
                            //         let { percent = 0 , satisfied , unsatisfied } = data[params.dataIndex];

                            //         return `满意度${satisfied}、占比（${percent}%）,\n不满意度、${unsatisfied}占比（${100 - percent}%）`
                            //     },
                            //     lineHeight:20,
                            //     // align:"left"
                            // }
                        },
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
                        this.dialogCfg.row = { optType:"network_quality_satisfaction" , ...row };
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
    .satisfaction{
        // padding: 16px;
        background-color: #FAFBFD;
      
        /deep/.el-scrollbar{
            .el-scrollbar__view{
                padding: 16px;
            }
        }
        
        .form-container{
            height: 48px;
        }

        .city-satisfaction{
            height: 400px;
            box-shadow: 0 0 6px rgba(0,0,0,.1);
            margin-top: 8px;
            border-radius: 4px;
            padding: 16px;
            .city-satisfaction-title{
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
            .city-satisfaction-content{
                height: 368px;
            }
        }

        .table-container{
            box-shadow: 0 0 6px rgba(0,0,0,.1);
            margin-top: 20px;
            border-radius: 4px;
            padding: 16px;
            background-color: #fff;
            
        }
    }
</style>


<style lang="less" >

    .satisfaction-detail-dialog{
        width: 90%;
        height: 90vh;
        margin-top: 5vh !important;
        margin-bottom:5vh !important;
    }
</style>
