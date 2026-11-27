import https from "@/utils/request";

const prefix = "/common";

/** 获取后端当前可查询的数据日期。 */
export const getAvailableDates = () => {
    return https.post(prefix + "/getAvailableDates", {});
}

/** 获取 Top1k 名单当前可查询的数据日期。 */
export const getTop1kAvailableDates = () => {
    return https.post(prefix + "/getTop1kAvailableDates", {});
}

/** 获取指定批次有数据的城市列表。 */
export const getCity = (datetime_str) => {
    // 调用公共城市列表接口，日期必须精确匹配后端批次目录。
    return https.post(prefix + "/getCity", { datetime_str });
}

/** 获取指定批次、指定城市下的区县列表。 */
export const getDistrict = (datetime_str, city) => {
    // 调用公共区县列表接口，为城市联动生成区县选项。
    return https.post(prefix + "/getAllDistrict", { datetime_str, city });
}
