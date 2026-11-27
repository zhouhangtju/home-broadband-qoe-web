import https from "@/utils/request";

/** 获取逐日超低满意用户趋势，可按区县筛选。 */
export const getTrendLineData = (district) => {
    // 调用大屏趋势接口，district 为空时统计全省。
    return https.get("/user-static/trend", { district });
}

/** 获取最新超低满意用户明细，可按区县筛选。 */
export const getUnsatisfiedListData = (district) => {
    // 调用大屏用户明细接口，district 为空时返回全部用户。
    return https.get("/user-static/unsatisfied-users", { district });
}

/** 获取最新满意与不满意用户占比，可按区县筛选。 */
export const getSatisfactionAnalysisData = (district) => {
    // 调用大屏满意度占比接口，district 为空时统计全省。
    return https.get("/user-static/satisfaction-analysis", { district });
}

/** 获取最新超低满意用户的地市分布，可按区县筛选。 */
export const getMapData = (district) => {
    // 调用大屏地区分布接口，district 为空时统计全省。
    return https.get("/user-static/district-distribution", { district });
}

/** 获取最新两天超低满意用户名单变化，可按区县筛选。 */
export const getUserStaticChange = (district) => {
    // 调用大屏用户变化接口，district 为空时统计全省。
    return https.get("/user-static/user_static_change", { district });
}

/** 获取最近七天频繁超低满意用户 Top10，可按区县筛选。 */
export const getTop10Data = (district) => {
    // 调用大屏频繁超低满意用户接口，district 为空时统计全省。
    return https.get("/user-static/frequent-unsatisfied-users", { district });
}

/** 获取最新两个 Top1k 统计周期的用户数对比，可按区县筛选。 */
export const getUserNumCompare = (district) => {
    // 调用大屏周期对比接口，district 为空时统计全省。
    return https.get("/user-static/comparison", { district });
}
