
/*

interface FormItemCfg {
    name:string                  //表单名称 
    elem:string                  //表单列      index | selection | default | custom  | link | edit
    code:string                  //表单编码
    col:number                   //表单项栅格占比
    offset:number                //表单项距上个栅格占比
    hidden:boolean               //是否隐藏
    attr:{}                      //对象配置 可绑定对象原生属性
    listener:{}                  //事件
}


interface GlobalFormCfg {
    labelWidth:string             //表单域标签的宽度                          
    labelPosition:string          //表单域标签的位置  left 或者 right              
    size:boolean,                 //表单内组件的尺寸  medium / small / mini    
    disabled:boolean,             //是否禁用该表单内的所有组件      
}


interface FormCfg {

    option:GlobalFormCfg,
    rows:Array<Array<FormItemCfg>>,
    rules:{}

}

*/


/** 默认公共表单项配置 **/
export const defaultCommonFormItemCfg = {
    col:6,
    value:"",
    attr:{},
    listener:{},
    disabled:false,
    clearable:true,
    suffix:false,  //后缀
    suffixWidth:40
}

export const defaultDateCfg = (item) => {

    let option = {

        "date":{
            
            placeholder:`请选择日期`,
            valueFormat:"yyyy-MM-dd",
            format:"yyyy-MM-dd",
            value:""

        },
        "week":{
            placeholder:`请选择周`,
            valueFormat:"yyyy-MM-dd",
            format:"yyyy 第 WW 周",
            value:""
        },
        "month":{
            placeholder:`请选择月`,
            valueFormat:"yyyy-MM",
            format:"yyyy-MM",
            value:""
        },
        "year":{
            placeholder:`请选择年`,
            valueFormat:"yyyy",
            format:"yyyy",
            value:""
        },
        "dates":{
            placeholder:`请选择一个或多个日期`,
            valueFormat:"yyyy-MM-dd",
            format:"yyyy-MM-dd",
            value:[]
        },
        "months":{
            placeholder:`请选择一个或多个月`,
            valueFormat:"yyyy-MM",
            format:"yyyy-MM",
            value:[]
        },
        "years":{
            placeholder:`选择一个或多个年`,
            valueFormat:"yyyy",
            format:"yyyy",
            value:[]
        },
        "daterange":{
            startPlaceholder:"开始日期",
            endPlaceholder:"结束日期",
            rangeSeparator:"-",
            valueFormat:"yyyy-MM-dd",
            format:"yyyy-MM-dd",
            value:["" , ""]
        },
        "monthrange":{
            startPlaceholder:"开始月份",
            endPlaceholder:"结束月份",
            rangeSeparator:"-",
            valueFormat:"yyyy-MM",
            format:"yyyy-MM",
            value:["" , ""]
        },
        "datetime":{
            placeholder:"请选择时间",
            valueFormat:"yyyy-MM-dd HH:mm:ss",
            format:"yyyy-MM-dd HH:mm:ss",
        },
        "datetimerange":{
            startPlaceholder:"开始时间",
            endPlaceholder:"结束时间",
            rangeSeparator:"-",
            valueFormat:"yyyy-MM-dd HH:mm:ss",
            format:"yyyy-MM-dd HH:mm:ss",
            value:["" , ""]    
        }



    }

    return option[item.type ?? 'date'] ?? {};
}   



/** 默认表单项配置 **/
export const defaultFormItemCfg = (item) => {


    let option = {
        "input":{
            type:"text",
            hiddenPasswordIcon:false , //是否隐藏密码类的显示按钮
            maxlength:255,             //最大长度   
            showWordLimit:false,       //是否显示文字限制
            showPassword:false,        //是否可切换显示隐藏的密码框
            autosize:false,            //文本框时是否可以放大
            rows:2,                    //textarea 行
            readonly:false,            //只读
            resize:"none",             //是否可以拉伸
            disabled:false,            //是否禁用
            // placeholder:`请输入${item.name}`, ///提示语
            placeholder:"请输入",
            autocomplete:"off",        // 
            popperClass:""             //自定义样式
        },
        "inputNumber":{
            min:0,
            max:100,
            precision:0,               ///精度    
            step:1,
            controlsPosition:"right",  //控制位置           
        },
        "select":{
            multiple:false,            //是否多选
            filterable:false,          //是否过滤
            // placeholder:`请选择${item.name}` , ///提示语
            placeholder:"请选择",
            remote:false,              //是否远程搜索
            collapseTags:true,         //是否是标签形式
            value:!!item?.multiple ? [] : "",
            debounceTime:0 ,            //防抖时间
            filterByPinyin:false ,       //是否根据拼音搜索
        },
        "datePicker":{
            type:"date",
            pickerOptions:{},
            ...defaultDateCfg(item)
        },
        "switch":{
            value:false
        },
        "checkbox":{
            value:[],
            option:[]
        },
        "radio":{
            option:[]
        },
        "cascader":{
            value:[]
        },
        "custom":{
           
        }   
    }


    return option[item.elem] ?? {}
}



export const defaultGlobalFormCfg = {
    inline:true,
    labelWidth: 70,
    labelPosition:"left",
    size:"small",
    validateOnRuleChange:false
}

/** 默认折叠表单配置 */
export const defaultCollapseFormCfg = {
    enable:false,
    collapsed:true, ///收缩
    collapsedWidth:48,
    barVisible:true
}


const defaultFormCfg = {
    option:{

    },
    row:[[]],
    rules:{},
    collapse:{}
}


export const mergeDefaultFormCfg = (cfg) => {

    /// 表单配置
    Object.assign(cfg , { ...defaultFormCfg , ...cfg } );

    /// 表单全局配置
    Object.assign(cfg.option , {  ...defaultGlobalFormCfg , ...cfg.option });

    /// 表单项配置
    cfg.row.forEach(item => {

        item.forEach(v => {
            Object.assign(v , { ...defaultCommonFormItemCfg , ...defaultFormItemCfg(v) , ...v } );
            v.labelWidth = v.labelWidth ?? cfg.option.labelWidth;
            v.value = v.defaultVal ?? v.value;
        })

    })

    /// 表单收缩面板配置
    Object.assign(cfg.collapse , {  ...defaultCollapseFormCfg , ...cfg.collapse });
}