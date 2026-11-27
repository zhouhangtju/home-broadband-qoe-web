/*

interface Column {
    name:string                  //列头名 
    type:string                  //列类型      index | selection | default | custom  | link | edit | tag | button-group
    code:string                  //列编码
    width:number                 //固定宽度    默认不设置
    mWidth:number                //最小宽度    120
    linkText:string             //钻取固定文字
    hidden:boolean               //隐藏列
    sort:boolean                 //是否排序
    align:String                 //文字对齐
    headerAlign:string           //头部对齐
    overflowTooltip:boolean      //是否超出提示 默认true
    headerFormatter:boolean      //头部自定义
    children:Array<Colum>        //是否子集
    reserveSelection:boolean     //是否记录选择项当数据改变时
    tagList:Array<string>        //tag列表  type == tag时生效
}


interface Pagination {
    show:boolean                          //默认显示
    position:string                       //左对齐，右对齐  默认 right
    pageIndex:number,                     //页码
    pageRowSize:number,                   //页尺寸
    sizes:Array                           //页尺寸列表  [5, 10, 20, 30, 50, 100, 200]
    pagerCount:number                     //页码按钮的数量，当总页数超  大于等于 5 且小于等于 21 的奇数
    total:number                          //总数
    layout:string                         //布局 total, sizes, prev, pager, next, jumper
    enableRecordSelection:boolean         //是否在分页的时候记录选择项，必须有rowKey
}

interface MergeCell {
    enable:boolean                        ///是否自动合并
    cols:Array<string>                    ///列的编码（表格列的编码）
    rows:Array<string>                    ///行的编码（表格列的编码）
}

interfacr Attrs {
    table:Object,
    pagination:Object
}


interface TableCfg {

    border:boolean          //是否有边框
    rowKey:string           //是否有rowKey
    header:Array<Column>    //头部
    height:string           //高度
    pagination:Pagination   //分页
    style:{

    }
    enableExpand:boolean    ///是否能够展开
    enableRowDrop:boolean   ///是否行拖拽
    mergeCell:MergeCell     ///合并单元格
    attr:Attr,
    rowDrop:RowDrop
}



*/

/** 默认配置 **/
const defaultTableCfg = {
    border:true ,
    rowKey:null,
    height:'100%',  
    header:[], 
    pagination:{},
    ///行间距类型 -- compact 紧凑 , normal 普通 , loose 宽松
    lineSpaceType:"normal",
    autoWidth:false,
    enableExpand:false,
    enableRowDrop:false,
    rowDrop:{},
    align:"",
    headerAlign:""
    // enableColumnDrop:false,

}

/** 默认列配置 **/
const defaultColumnCfg = {
    mWidth:120,
    hidden:false,
    overflowTooltip:true,
    headerFormatter:false
}

/** 默认分页配置 **/
const defaultPaginationCfg = {
    show:true,
    position:"right",
    pageIndex:1,
    pageRowSize:10,
    sizes:[5, 10, 20, 30, 50, 100, 200],
    pagerCount:7,
    total:0,
    layout:"total, sizes, prev, pager, next, jumper",
    enableRecordSelection:false,
    client:false,   ///是否前端分页
}

/** 默认合并单元格配置 **/
const defaultMergeCellCfg = {
    enable:false,
    cols:[],
    rows:[]
}

/** 默认属性 **/
const defaultAttrs = {
    table:{},
    pagination:{}
}

/** 默认事件 **/
const defaultListeners = {
    table:{},
    pagination:{}
}

/** 默认选择配置 **/
const defaultSelection = {
    
}

/** 行拖拽配置 **/

const defaultRowDrop = {
    handle:false,
}


export const mergeDefaultTableCfg = (option = {}) => {

    ///表格配置

    Object.assign(option , { ...defaultTableCfg , ...option , ...{
        height: option.height === "auto" ? null : defaultTableCfg.height || option.height
    } } )

 
    ///列

    let mergeHeaderCfg = (header) => {

        header.forEach(item => {

            Object.assign(item , { ...defaultColumnCfg , ...item } );
            
            if(item.children){

                mergeHeaderCfg(item.children)
            }
    
        })

    }

    mergeHeaderCfg(option.header);


    ///分页
    option.pagination = option.pagination ?? {};
    Object.assign( option.pagination , { ...defaultPaginationCfg , ...option.pagination });

    ///合并单元格
    option.mergeCell = option.mergeCell ?? {};
    Object.assign( option.mergeCell , { ...defaultMergeCellCfg , ...option.mergeCell  } );

    ///默认配置
    option.attrs = option.attrs ?? {};
    Object.assign( option.attrs , { ...defaultAttrs , ...option.attrs } );

    option.listeners = option.listeners ?? {};
    Object.assign( option.listeners , { ...defaultListeners , ...option.listeners })
    
    option.rowDrop = option.rowDrop ?? {};
    Object.assign( option.rowDrop , { ...defaultRowDrop , ...option.rowDrop })

    ///数据
    
    return option;
}