import https from "@/utils/request";

const prefix = "/network_quality_statistics";

/** 获取网络质量统计区块数据。 */
export const getBlockList = () => {
    // 调用无入参的网络质量区块统计接口。
    return https.post(prefix + "/getBlockList", {});
}

/** 分页查询网络质量统计用户数据。 */
export const getListTableData = ({
    datetime_str,
    userId,
    city,
    pageIndex,
    pageRowSize,
    beginScore,
    endScore
}) => {
    // 调用网络质量用户表格接口，参数口径与满意度用户表格一致。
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

/** 获取质差用户的性能指标和归因详情。 */
export const getSatisfactionListTableData = ({ datetime_str, userId }) => {
    // 调用网络质量详情接口；非质差用户会按文档返回空数组。
    return https.post(prefix + "/getSatisfactionListTableData", { datetime_str, userId });
}
