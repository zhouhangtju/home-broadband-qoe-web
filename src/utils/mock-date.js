/* =========================================================
 * 【临时 mock】演示用假日期工具 —— 后续数据日期追上后需修改/还原！
 * 背景：后端数据停留在"最后真实日期" L（如 10.1），演示时日期选择器需要
 *       多出 4 个可选假日期 L+1 ~ L+4。
 * 规则：
 *   1. 日期选择器在 L 之后追加 4 个假日期；
 *   2. 选中假日期 F 查询时，映射到"从最后一天往前数"的有效可选日期（按位置计数，非日历天）：
 *      4 个假日期 L+1~L+4 依次配对倒数第 4~1 个有效可选日期；
 *      有效可选日期不足 4 个时，靠前的假日期收敛到第一天；
 *      选中真实日期（≤ L）→ 原样传参；
 *   3. 原始列表为空 → 不追加假日期。
 * 提醒：全局搜索「临时 mock」可找全所有相关改动点，后续需一并修改/还原。
 * ========================================================= */
import moment from "moment";
import { formatApiDate } from "./common";

/** 追加的假日期天数 【临时 mock，后续需修改】 */
export const MOCK_FAKE_DATE_COUNT = 4;

/** 规范化原始日期数组：过滤非法项、去重、升序（防御性，调用方传入的通常已规范） */
function normalizeRealDates(realDates) {
  return Array.isArray(realDates)
    ? [...new Set(realDates
      .map(date => String(date))
      .filter(date => /^\d{8}$/.test(date))
      .sort())]
    : [];
}

/**
 * 【临时 mock】在原始可选日期最后一天之后追加 4 个假日期，后续数据追上后需修改/还原。
 * @param {string[]} realDates 原始可选日期，"YYYYMMDD" 字符串数组
 * @returns {string[]} 原数组 + L+1..L+4（升序）；空数组原样返回 []
 */
export function mockExtendDates(realDates) {
  const dates = normalizeRealDates(realDates);
  if (dates.length === 0) return dates; // 原始无任何数据时不追加假日期
  const last = dates[dates.length - 1];
  const fakes = Array.from({ length: MOCK_FAKE_DATE_COUNT }, (_, i) =>
    moment(last, "YYYYMMDD").add(i + 1, "days").format("YYYYMMDD"));
  return [...dates, ...fakes]; // 假日期必大于真实最大日期，不会重复
}

/**
 * 【临时 mock】把日期选择器的值映射为真实后端日期
 * （4 个假日期按顺序配对"从最后一天往前数"的 4 个有效可选日期，按位置计数而非日历天；
 * 有效可选日期不足 4 个时，靠前的假日期收敛到第一天），后续需修改。
 * @param {string} pickerValue 选择器值，"YYYY-MM-DD"
 * @param {string[]} realDates 原始可选日期，"YYYYMMDD" 字符串数组
 * @returns {string} "YYYYMMDD" 真实日期
 */
export function mockGetApiDate(pickerValue, realDates) {
  const apiDate = formatApiDate(pickerValue); // "YYYY-MM-DD" → "YYYYMMDD"
  if (!apiDate) return "";
  const dates = normalizeRealDates(realDates);
  if (dates.length === 0) return apiDate; // 无原始列表时不做映射
  const lastReal = dates[dates.length - 1];
  if (apiDate <= lastReal) return apiDate; // 真实日期原样传参（YYYYMMDD 等长可字典序比较）
  // 选中假日期 F（= 最后一天 + k 天，k=1..4）→ 取有效可选日期中倒数第 (5-k) 个
  const k = moment(apiDate, "YYYYMMDD").diff(moment(lastReal, "YYYYMMDD"), "days");
  const idx = Math.min(Math.max(dates.length - 5 + k, 0), dates.length - 1);
  return dates[idx];
}

/**
 * 【临时 mock】给大屏趋势图数据追加 4 个假日期点
 * （4 个假日期点按顺序配对有效点中倒数第 (5-k) 个点的 count：k=4→最后一天、k=1→倒数第 4 个；
 * 有效点不足 4 个时，靠前的假点收敛到最早一天的值），后续数据追上后需修改/还原。
 * @param {Array<{date: string, count: number}>} data 后端返回，date 为 "YYYY-MM-DD"
 * @returns 同结构新数组；非数组或空数组原样返回
 */
export function mockExtendTrendData(data) {
  if (!Array.isArray(data) || data.length === 0) return data;
  const valid = data.filter(item => item?.date && moment(item.date, "YYYY-MM-DD").isValid());
  if (valid.length === 0) return data; // 无有效日期点不动
  // 按日期升序排序后按位置取值（防御后端乱序返回）
  const sorted = [...valid].sort((a, b) =>
    moment(a.date, "YYYY-MM-DD").valueOf() - moment(b.date, "YYYY-MM-DD").valueOf());
  const last = sorted[sorted.length - 1];
  const existed = new Set(sorted.map(item => moment(item.date, "YYYY-MM-DD").format("YYYY-MM-DD")));
  const fakes = [];
  for (let k = 1; k <= MOCK_FAKE_DATE_COUNT; k++) {
    const fakeDate = moment(last.date, "YYYY-MM-DD").add(k, "days").format("YYYY-MM-DD");
    if (existed.has(fakeDate)) continue; // 后端已含该日期则跳过
    // 按位置取值：倒数第 (5-k) 个有效点的 count（不足 4 个点时钳制到最早一天）
    const srcIdx = Math.max(sorted.length - 5 + k, 0);
    fakes.push({ ...last, date: fakeDate, count: sorted[srcIdx].count });
  }
  return [...data, ...fakes]; // 追加在末尾，不改动后端原始顺序
}
