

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
                /* 文档中的查询日期为单日精确匹配，不再按用户切换日期范围。 */
                {
                    code:"city",
                    elem:"select",
                    name:"",
                    value:"",
                    option:[],
                    filterable:true,
                    col:4,
                    clearable:false,
                    labelWidth:0,
                    attr:{
                        size:"medium",
                    },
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
                    placeholder:"低满概率开始分数"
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
                    placeholder:"低满概率结束分数"
                },
                {
                    code:"todo",
                    elem:"custom",
                    name:"",
                    value:"",
                    filterable:true,
                    col:2,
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
            // {
            //     name:"序号",
            //     code:"index",
            //     type:"index",
            //     width:50
            // },
            {
                name:"宽带账号",
                code:"username"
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
            {
                name:"低满概率",
                code:"score",
            },
            // {
            //     name:"装维服务根因溯源",
            //     type:"link",
            //     linkText:"详情",
            //     code:"installation_service_satisfaction_reason",
            // },
            // {
            //     name:"网络质量根因溯源",
            //     type:"link",
            //     linkText:"详情",
            //     code:"network_quality_satisfaction_reason",
            // },
            // {
            //     name:"序号",
            //     code:"index",
            //     type:"index",
            //     width:50
            // },
            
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
            {
                name:"序号",
                code:"index",
                type:"index",
                width:50
            },
            {
                name:"局域网上行统计",
                code:"lanUpStatistics"
            },
            {
                name:"局域网下行统计",
                code:"lanDownStatistics",
            },
            {
                name:"子设备WLAN无线类型",
                code:"subDeviceWlanRadioType",
            },
            {
                name:"WIFI局域网上行统计",
                code:"wifiLanUpStatistics",
            },
            {
                name:"WIFI局域网下行统计",
                code:"wifiLanDownStatistics",
            },
            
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



export function checkScore(score, fieldName) {
    // 1. 排除 null/undefined/空字符串 等空值
    if (score === null || score === undefined || score === '') {
        return { message:`${fieldName}不能为空` , success:false };
    }
    // 2. 转换为数字（处理表单传入的字符串类型，如"5"）
    const num = Number(score);
    // 3. 判断是否为有效数字
    if (isNaN(num)) {
        return { message: `${fieldName}必须是数字` , success:false };
    }
    // 4. 严格判断是否为整数（排除 5.5、10.0 这类值）
    if (!Number.isInteger(num)) {
        return { message: `${fieldName}必须是整数`, success:false };
    }
    // 5. 判断数值范围
    if (num < 0 || num > 100) {
        return { message: `${fieldName}必须是大于等于0且小于等于100的整数`, success:false };
    }
    // 校验通过
    return { success:true };
}
