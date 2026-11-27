import moment from "moment";

export const queryListForm = (self) => {

    return {

        option:{

            labelWidth:80,
            labelPosition:"left",
            size:"small",

        },
        row:[
            [
                // {
                //     code:"userId",
                //     elem:"input",
                //     name:"",
                //     value:"",
                //     col:4,
                //     clearable:true,
                //     labelWidth:0,
                //     attr:{
                //         size:"medium",
                //     },
                //     placeholder:"用户ID"
                // },
                {
                    code:"city",
                    elem:"select",
                    name:"",
                    value:"",
                    option:[],
                    col:4,
                    filterable:true,
                    clearable:true,
                    labelWidth:0,
                    attr:{
                        size:"medium",
                    },
                    placeholder:"选择地市"
                },
                {
                    code:"district",
                    elem:"select",
                    name:"",
                    value:"",
                    option:[],
                    col:4,
                    filterable:true,
                    clearable:true,
                    labelWidth:0,
                    attr:{
                        size:"medium",
                    },
                    placeholder:"选择区县"
                },
                {
                    code:"date",
                    elem:"datePicker",
                    name:"",
                    value:"",
                    valueFormat:"yyyy-MM-dd",
                    attr:{ size:"medium" },
                    clearable:false,
                    col:4,
                    labelWidth:0,
                    placeholder:"选择统计日期",
                    pickerOptions:{
                        disabledDate(time) {
                            const date = moment(time).format("YYYYMMDD");
                            return !self.availableDates.includes(date);
                        },
                    }
                },
                {
                    code:"todo",
                    elem:"custom",
                    name:"",
                    value:"",
                    filterable:true,
                    col:6,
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
                name:"用户ID",
                code:"username"
            },
            {
                name:"地市",
                code:"city"
            },
            {
                name:"区县",
                code:"district"
            },
            {
                name:"低满概率",
                code:"score",
            },
            {
                name:"近30天预测次数",
                code:"predictCnt"
            },
            {
                name:"网络质量根因溯源",
                type:"link",
                linkText:"详情",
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
            //     name:"序号",
            //     code:"index",
            //     type:"index",
            //     width:50
            // },
            // {
            //     name: "统计日期",
            //     code: "static_date"
            // },
            // {
            //     name: "该天数据是否异常",
            //     code: "if_abnormal",
            //     type:"custom",
            //     width:160
            // },
            // {
            //     name: "异常特征",
            //     code: "abnormal_feature"
            // },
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
            // {
            //     name: "厂商",
            //     code: "equipmentid_vendor"
            // },
            // {
            //     name: "型号",
            //     code: "equipmentid"
            // },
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



export const getChartList = () => {

    return [
            {
                name: "HTTPTEST速度",
                code: "httptestspeed",
            },
            {
                name: "HTTPTESTCONNECT时间",
                code: "httptestconnecttime",
            },
            {
                name: "HTTPTEST成功ESS速率",
                code: "httptestsuccessrate",
            },
            {
                name: "网页TESTFIRST响应DELAY",
                code: "webtestfirstresponsedelay",
            },
            {
                name: "网页TESTFISTPAGE时间",
                code: "webtestfirstpagetime",
            },
            {
                name: "网关下挂设备数量",
                code: "subdevicelength",
            },
            {
                name: "下挂设备最大TX速率",
                code: "subdevicemaxtxrate",
            },
            {
                name: "持续运行时长",
                code: "runingtime"
            },
            {
                name: "CPU利用率",
                code: "cpu_rate"
            },
            {
                name: "内存占用率",
                code: "ram_rate"
            },
            {
                name: "TCP时延",
                code: "tcp_gt300_rate"
            },
            {
                name: "丢包率",
                code: "lostpck_rate"
            },
            {
                name: "播放成功率",
                code: "suctimes_rate"
            },
            {
                name: "EPG响应时延达标率",
                code: "epg_resp_reach_rate",
            },
            {
                name: "卡顿/花屏总时长",
                code: "al_stutteralltime",
            },
            {
                name: "卡顿/花屏次数",
                code: "al_stutterallcount"
            },
            {
                name: "CPU利用率",
                code: "al_cpu_utilization"
            },
            {
                name: "内存利用率",
                code: "al_memory_utilization"
            },
            {
                name: "平均下载吞吐量",
                code: "al_avgdownloadthroughput"
            },
            {
                name: "平均TCP重传率",
                code: "al_avgtcpretran"
            },
            {
                name: "缓冲时间",
                code: "al_buffertime"
            },
            {
                name: "无线信号强度",
                code: "al_wirelesssignalstrength"
            }
    ].map(item => ({
        ...item , option:{}
    }))

}
