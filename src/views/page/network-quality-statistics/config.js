import moment from "moment";

// export const getBlockList = () => {
//     return [{
//         name:"总体网络质量",
//         value:"92.5",
//         compareValue:"2.3",
//         compareIndexName:"较上月",
//         compareChangeType:"up",     /// 1 增长  2 衰减
//     },{
//         name:"同比增长",
//         value:"+5.8",
//         compareValue:"1.2",
//         compareIndexName:"较去年同期",
//         compareChangeType:"up",     /// 1 增长  2 衰减
//     },{
//         name:"环比增长",
//         value:"+2.3",
//         compareValue:"0.5",
//         compareIndexName:"较上月",
//         compareChangeType:"up",     /// 1 增长  2 衰减
//     }]
// }


export const getBlockList = () => {
    return [{
        name:"总体网络质量",
        value:"",
        compareValue:"",
        compareIndexName:"较上月",
        compareChangeType:"",     /// 1 增长  2 衰减
    },{
        name:"同比增长",
        value:"",
        compareValue:"",
        compareIndexName:"较去年同期",
        compareChangeType:"",     /// 1 增长  2 衰减
    },{
        name:"环比增长",
        value:"",
        compareValue:"",
        compareIndexName:"较上月",
        compareChangeType:"",     /// 1 增长  2 衰减
    }]
}


export const queryListForm = (self) => {

    return {

        option:{

            labelWidth:80,
            labelPosition:"left"

        },
        row:[
            [
                {
                    code:"userId",
                    elem:"input",
                    name:"",
                    value:"",
                    option:[],
                    filterable:true,
                    col:4,
                    clearable:true,
                    labelWidth:0,
                    attr:{
                        size:"medium",
                    },
                    placeholder:"宽带账号"
                },
                {
                    code:"city",
                    elem:"select",
                    name:"",
                    value:"",
                    option:[],
                    col:4,
                    clearable:false,
                    attr:{
                        size:"medium",
                    },
                    labelWidth:0,
                    placeholder:"选择地市"
                },
                {
                    code:"date",
                    elem:"datePicker",
                    name:"",
                    value:"",
                    labelWidth:110,
                    attr:{
                        size:"medium",
                    },
                    filterable:true,
                    clearable:false,
                    valueFormat:"yyyy-MM-dd",
                    hidden:false,
                    col:4,
                    labelWidth:0,
                    pickerOptions:{
                        disabledDate(time) {
                            const date = moment(time).format("YYYYMMDD");
                            return !self.availableDates.includes(date);
                        },
                    }
                },
                {
                    code:"dateRange",
                    elem:"datePicker",
                    type:"daterange",
                    name:"",
                    value:["",""],
                    labelWidth:110,
                    attr:{
                        size:"medium",
                    },
                    hidden:true,
                    filterable:true,
                    clearable:false,
                    col:6,
                    labelWidth:0,
                    pickerOptions:{
                        disabledDate(time) {
                            let startDate = self.startDate;
                            console.log(startDate)
                            return (startDate && Math.abs(moment(time).diff(moment(startDate),'days')) > 7) || moment(time).diff(moment(),'days') >= 0;
                        },
                        onPick:({ maxDate, minDate }) => {
                    
                            if (minDate && !maxDate) {
                                minDate = moment(minDate).format("YYYY-MM-DD")
                                self.startDate = minDate;
                            }
                        }
                    }
                },
                {
                    code:"beginScore",
                    elem:"input",
                    name:"",
                    value:"",
                    col:4,
                    clearable:true,
                    labelWidth:0,
                    attr:{
                        size:"medium",
                    },
                    placeholder:"满意度开始分数"
                },
                {
                    code:"endScore",
                    elem:"input",
                    name:"",
                    value:"",
                    col:4,
                    clearable:true,
                    labelWidth:0,
                    attr:{
                        size:"medium",
                    },
                    placeholder:"满意度结束分数"
                },
                {
                    code:"todo",
                    elem:"custom",
                    name:"",
                    value:"",
                    filterable:true,
                    col:3,
                    clearable:true,
                    labelWidth:0
                }
                
            ]
        ],
        collapse:{
            enable:true,
            collapsed:true,
            barVisible:false
        }

        
    }


}



export const queryListTable = (self) => {
    const cfg = {
        // hasSelect:true,
        border:true,
        align:"left",
        height:"auto",
        header:[
            
            {
                name:"宽带账号",
                code:"userId"
            },
            {
                name:"地市",
                code:"city",
            },
            {
                name:"区县",
                code:"district",
            },
            // {
            //     name:"预测低满分值",
            //     code:"score",
            // },
            // {
            //     name:"装维服务满意度",
            //     code:"installation_service_satisfaction",
            // },
            // {
            //     name:"装维服务根因溯源",
            //     type:"link",
            //     linkText:"详情",
            //     code:"installation_service_satisfaction_reason",
            // },
            {
                name:"网络质量低满概率",
                code:"score",
            },
            {
                name:"网络质量根因溯源",
                type:"custom",
                align:"center",
                code:"network_quality_satisfaction_reason",
            },
        ],
        data:[],
        pagination:{
            
            position:"right",
            pageIndex:1,
            pageRowSize:10,
            total:0
        },
        
        

    };
    return cfg;
}





export const querySatisfactionDetailTableCfg = (self) => {
    const cfg = {
        // hasSelect:true,
        border:true,
        align:"left",
        header:[
            { name:"指标", code:"name" },
            { name:"当前值", code:"value" },
            // {
            //     name: "HTTPTEST速度",
            //     code: "httptestspeed",
            //     width:160
            // },
            // {
            //     name: "HTTPTESTCONNECT时间",
            //     code: "httptestconnecttime",
            //     width:200
            // },
            // {
            //     name: "HTTPTEST成功ESS速率",
            //     code: "httptestsuccessrate",
            //     width:200
            // },
            // {
            //     name: "网页TESTFIRST响应DELAY",
            //     code: "webtestfirstresponsedelay",
            //     width:200
            // },
            // {
            //     name: "网页TESTFISTPAGE时间",
            //     code: "webtestfirstpagetime",
            //     width:200
            // },
            // {
            //     name: "网关下挂设备数量",
            //     code: "subdevicelength",
            //     width:200
            // },
            // {
            //     name: "下挂设备最大TX速率",
            //     code: "subdevicemaxtxrate",
            //     width:200
            // },
            // // {
            // //     name: "厂商",
            // //     code: "equipmentid_vendor"
            // // },
            // // {
            // //     name: "型号",
            // //     code: "equipmentid"
            // // },
            // {
            //     name: "持续运行时长",
            //     code: "runingtime"
            // },
            // {
            //     name: "CPU利用率",
            //     code: "cpu_rate"
            // },
            // {
            //     name: "内存占用率",
            //     code: "ram_rate"
            // },
            // {
            //     name: "TCP时延",
            //     code: "tcp_gt300_rate"
            // },
            // {
            //     name: "丢包率",
            //     code: "lostpck_rate"
            // },
            // {
            //     name: "播放成功率",
            //     code: "suctimes_rate"
            // },
            // {
            //     name: "EPG响应时延达标率",
            //     code: "epg_resp_reach_rate",
            //     width:200
            // },
            // {
            //     name: "卡顿/花屏总时长",
            //     code: "al_stutteralltime",
            //     width:200
            // },
            // {
            //     name: "卡顿/花屏次数",
            //     code: "al_stutterallcount"
            // },
            // {
            //     name: "CPU利用率",
            //     code: "al_cpu_utilization"
            // },
            // {
            //     name: "内存利用率",
            //     code: "al_memory_utilization"
            // },
            // {
            //     name: "平均下载吞吐量",
            //     code: "al_avgdownloadthroughput"
            // },
            // {
            //     name: "平均TCP重传率",
            //     code: "al_avgtcpretran"
            // },
            // {
            //     name: "缓冲时间",
            //     code: "al_buffertime"
            // },
            // {
            //     name: "无线信号强度",
            //     code: "al_wirelesssignalstrength"
            // }
            
        ],
        data:[],
        pagination:{
            show:false,
            position:"right",
            pageIndex:1,
            pageRowSize:10,
            total:0
        },
        
        

    };
    return cfg;
}
