// 满意度大屏配置文件

// 城市数据
export const CITY_DATA = [
  { name: '杭州市', value: 850 },
  { name: '宁波市', value: 780 },
  { name: '温州市', value: 690 },
  { name: '嘉兴市', value: 520 },
  { name: '湖州市', value: 480 },
  { name: '绍兴市', value: 550 },
  { name: '金华市', value: 620 },
  { name: '衢州市', value: 380 },
  { name: '舟山市', value: 280 },
  { name: '台州市', value: 680 },
  { name: '丽水市', value: 320 }
];

// 时间范围数据
export const TIME_RANGE_DATA = [
  '11-14', '11-15', '11-16', '11-17', '11-18', '11-19', '11-20'
];

// 默认图表配置
export const DEFAULT_CHART_CONFIG = {
  // 趋势图默认配置
  trendChart: {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: TIME_RANGE_DATA
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '用户数',
        type: 'line',
        stack: '总量',
        areaStyle: {},
        emphasis: {
          focus: 'series'
        },
        data: [120, 132, 101, 134, 90, 230, 210]
      }
    ]
  },
  
  // 饼图默认配置
  pieChart: {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: '用户心理',
        type: 'pie',
        radius: '50%',
        data: [
          { value: 400, name: '满意' },
          { value: 300, name: '一般' },
          { value: 300, name: '不满意' }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  },
  
  // 地图默认配置
  mapChart: {
    tooltip: {
      trigger: 'item'
    },
    visualMap: {
      min: 0,
      max: 1000,
      left: 'left',
      top: 'bottom',
      text: ['高', '低'],
      inRange: {
        color: ['#e0f3f8', '#0099cc']
      },
      calculable: true
    },
    series: [
      {
        name: '用户数',
        type: 'map',
        map: 'zhejiang',
        roam: false,
        label: {
          show: true
        },
        emphasis: {
          label: {
            show: true
          }
        },
        data: CITY_DATA
      }
    ]
  },
  
  // 柱状图默认配置
  barChart: {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      data: ['用户数']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      boundaryGap: [0, 0.01]
    },
    yAxis: {
      type: 'category',
      data: ['上海市', '天津市']
    },
    series: [
      {
        name: '用户数',
        type: 'bar',
        data: [650, 1020]
      }
    ]
  }
};

// 模拟数据生成函数
export const generateMockData = (cityName) => {
  // 根据城市名称生成模拟数据
  const baseValue = CITY_DATA.find(city => city.name === cityName)?.value || 500;
  
  return {
    // 模拟趋势图数据
    trendData: TIME_RANGE_DATA.map(() => Math.floor(Math.random() * 100) + baseValue - 50),
    
    // 模拟饼图数据
    pieData: [
      { value: Math.floor(Math.random() * 200) + 300, name: '满意' },
      { value: Math.floor(Math.random() * 200) + 200, name: '一般' },
      { value: Math.floor(Math.random() * 200) + 200, name: '不满意' }
    ],
    
    // 模拟柱状图数据
    barData: [
      Math.floor(Math.random() * 500) + 500,
      Math.floor(Math.random() * 500) + 800
    ]
  };
};

// 文件上传配置
export const UPLOAD_CONFIG = {
  maxSize: 500 * 1024, // 500KB
  acceptTypes: ['image/jpeg', 'image/png'],
  acceptExtensions: ['.jpg', '.jpeg', '.png'],
  uploadUrl: '/api/upload' // 实际项目中替换为真实的上传接口
};
