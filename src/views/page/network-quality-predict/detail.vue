<template>
    <div class="predict-detail box-100">
        <div class="predict-detail-tip-content">
            <div class="predict-detail-tip">疑似短期满意度差</div>
        </div>
        <div class="predict-detail-content scroll-box">
            <el-scrollbar>
                <div 
                    v-for="item in chartList" 
                    :key="item.name"
                    class="chart-item"
                >    
                    <common-chart ref="chart" :option="item.option"></common-chart>
                </div>    
            </el-scrollbar>
        </div>
    </div>
</template>

<script>

import * as NQPApi from "@/api/network-quality-predict";

export default {

    data(){

        return {
            chartOption:{},
            chartList:[]
        }

    },
    components:{

    },
    props:{
        row:{
            type:Object,
            default:() => ({})
        }
    },
    computed:{
        optType(){
            return this.row.optType ;
        }
    },
    methods:{

        async renderOption(){
            
            const userId = this.row.username;

            // 调用用户网络质量预测详情接口，展示当前值与 T+1、T+2 预测值。
            NQPApi.getPredicedUserNetworkQuality({
                datetime:this.row.datetime,
                userId
            }).then(res => {
                this.chartList = (res?.data?.features ?? []).map(item => ({
                    ...item,
                    option:this.getChartOption(item)
                }));
            })

        },
        getChartOption(obj){

            let option = {
                grid:{
                    left:80,
                    right:20,
                    top:50
                },
                title:{
                    text:obj.name + (obj.unit || ""),
                    left:10,
                    textStyle:{
                        fontSize:16
                    }
                },
                xAxis: {
                    type: 'category',
                    data:["当前", "T+1", "T+2"],
                    axisLabel:{
                        fontSize:14
                    }
                },
                yAxis: {
                    type: 'value',
                    axisLabel:{
                        fontSize:14
                    }
                },
                legend:{
                    right:20,
                    top:10,
                    textStyle:{
                        fontSize:14
                    }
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
                        name:obj.name,
                        data:[obj.current, obj.predD1, obj.predD2],
                        type: "line",
                    }
                ]
            }
            return option
        },
        changeElem(code , val , elem , other){


        },
        buttonFunc(){

        },
        close(type){
            this.$emit("close",type)
        }

    },
    created(){

    },
    async mounted(){

       await this.renderOption();

    }


}


</script>


<style lang="less" scoped>

    .predict-detail{
        height: 100%;
        padding: 16px 20px 20px;

        .predict-detail-tip-content{
            position: relative;
            height: 28px;

            margin-bottom: 12px;
            width: 100%;
            .predict-detail-tip{
                height: 28px;
                line-height: 28px;
                background: #fcaf41;
                color:#fff;
                float: right;
                padding: 0 14px;
                text-align: center;
                border-radius: 4px;
                font-size: 14px;
            }
        }

        .predict-detail-content{
            height: calc(100% - 40px);
        }
        .chart-item{
            height: 240px;  

        }

        .chart-item + .chart-item{
            margin-top: 16px;
        }
    }

</style>
