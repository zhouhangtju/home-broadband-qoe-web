import https from "@/utils/request";

const prefix = "/satisfaction";

/** 获取指定日期、城市下各区县的满意/不满意用户数。 */
export const getCitySatisfaction = ({ datetime_str, city }) => {
    // 调用地市满意度计数接口，供满意度图表展示。
    return https.post(prefix + "/getCitySatisfaction", { datetime_str, city });
}

/** 分页查询指定日期的满意度用户数据。 */
export const getListTableData = ({
    datetime_str,
    userId,
    city,
    pageIndex,
    pageRowSize,
    beginScore,
    endScore
}) => {
    // 调用满意度用户表格接口；按用户查询时后端要求同时传 city。
    return https.post(prefix + "/getListTableData", {
        datetime_str,
        userId,
        city,
        pageIndex,
        pageRowSize,
        beginScore,
        endScore
    });
}
