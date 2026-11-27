import https from "@/utils/request";

const prefix = "/networkQualityPredict";

/** 分页获取网络质量预测用户名单。 */
export const getPredicedUserInfo = ({
    datetime,
    userId,
    city,
    district,
    pageIndex,
    pageRowSize
}) => {
    // 调用预测用户名单接口；本模块的日期字段按文档使用 datetime。
    return https.post(prefix + "/getPredicedUserInfo", {
        datetime,
        userId,
        city,
        district,
        pageIndex,
        pageRowSize
    });
}

/** 获取单个预测用户当前值及后两天的网络质量预测值。 */
export const getPredicedUserNetworkQuality = ({ datetime, userId }) => {
    // 调用用户网络质量预测详情接口，用户必须位于当前批次预测名单内。
    return https.post(prefix + "/getPredicedUserNetworkQuality", { datetime, userId });
}
