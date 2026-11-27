import https from "@/utils/request";

/** 分页获取连续两天质差用户（Top1k）名单。 */
export const getListTableData = ({ datetime_str, city, district, pageIndex, pageRowSize }) => {
    // 调用 Top1k 名单分页接口，datetime_str 对应 top1k 数据表名。
    return https.post("/top_1k_bad_user", { datetime_str, city, district, pageIndex, pageRowSize });
}

/** 导出当前日期及筛选条件下的全部 Top1k 名单。 */
export const exportExcel = ({ datetime_str, city, district }) => {
    // 调用 Top1k CSV 导出接口，文件名携带当前统计日期。
    return https.postBlob(
        "/top_1k_bad_user/export",
        { datetime_str, city, district },
        {},
        `top_1k_${datetime_str}.csv`
    );
}
