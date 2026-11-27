
export function getDateType(str) {
  return {
    '[object String]': 'String',
    '[object Object]': 'Object',
    '[object Function]': 'Function',
    '[object Number]': 'Number',
    '[object Array]': 'Array',
    '[object Blob]': 'Blob'
  }[Object.prototype.toString.call(str)];
}

/** 将日期选择器值转换为后端接口要求的 YYYYMMDD。 */
export function formatApiDate(value) {
  return value ? String(value).replace(/-/g, "").slice(0, 8) : "";
}
