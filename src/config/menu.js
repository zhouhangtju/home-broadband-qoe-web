export const menuList = [
    {
        name:"满意度大屏",
        code:"satisfaction-screen",
        component:() => import(`@/views/page/satisfaction-screen/index.vue`)
    },
    {
        name:"满意度",
        code:"satisfaction",
        component:() => import(`@/views/page/satisfaction/index.vue`)
    },{
        name:"网络质量统计",
        code:"network-quality-statistics",
        component:() => import(`@/views/page/network-quality-statistics/index.vue`)
    },{
        name:"网络质量预测",
        code:"network-quality-predict",
        component:() => import(`@/views/page/network-quality-predict/index.vue`)
    },{
        name:"满意度TOP1000",
        code:"satisfaction-top-1000",
        component:() => import(`@/views/page/satisfaction-top-1000/index.vue`)
    }
]