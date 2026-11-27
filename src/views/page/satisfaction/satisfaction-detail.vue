<template>
    <div :class="['satisfaction-detail', 'box-100']">
   
        <zcp-table 
            ref="zcp-table" 
            :option="ListTable"
        ></zcp-table>
       
    </div>
</template>

<script>

import { querySatisfactionDetailTableCfg } from "./config";
import * as NqsApi from "@/api/network-quality-statistics";

export default {

    data(){

        return {

            ListTable:querySatisfactionDetailTableCfg(this),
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
            
            // 调用网络质量详情接口，展示用户的当前性能指标。
            NqsApi.getSatisfactionListTableData({
                datetime_str:this.row.datetime_str,
                userId:this.row.username
            }).then(res => {
                this.ListTable.data = res?.data?.[0]?.metrics ?? [];
                this.ListTable.pagination.total = this.ListTable.data.length;
            })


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

    .satisfaction-detail{

        // padding:16px 24px;

        padding: 16px;
        padding-top: 0;

    }

</style>
