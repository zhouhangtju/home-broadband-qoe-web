<template>
  <div class="commmon-chart box-100">
    <div class="chart box-100" ref="chart" style="width: 100%; height: 100%"></div>
  </div>
</template>

<script>
import * as echarts from 'echarts';
// import ResizePolyfill from 'resize-observer-polyfill';

export default {
  name: 'common-chart',
  data () {
    return {
      chart: null,
    };
  },
  props: {
    option: {
      type: Object,
      default: () => ({}),
    },
    dispose: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    renderDom () {
      if (this.chart) {
        this.chart.dispose();
        this.chart = null;
      }

      this.chart = echarts.init(this.$refs['chart']);
      this.addResizeListener(); // 添加resize监听器

      this.renderChart();
    },
    addResizeListener () {
      const resizeHandler = () => {
        if (this.chart) {
          this.chart.resize();
        }
      };

      window.addEventListener('resize', resizeHandler);
      this.resizeHandler = resizeHandler; // 保存引用以便在销毁时移除
    },
    removeResizeListener () {
      if (this.resizeHandler) {
        window.removeEventListener('resize', this.resizeHandler);
        this.resizeHandler = null; // 清空引用
      }
    },
    renderChart () {
      if (this.dispose) {
        this.chart.dispose();
        this.chart = null;
        this.chart = echarts.init(this.$refs['chart']);
      }

      this.chart?.clear();

      this.$nextTick(() => {
        // console.log(this.option); // 检查传递的 option
        this.chart.setOption(this.option);

        this.chart.getZr().off('click');
        this.chart.getZr().on('click', params => {
          this.$emit('zrclick', params);
        })
        this.chart.getZr().on('mousemove', params => {
          this.$emit('zrmouseover', params);
        });

        console.log(111,this.chart);

        // this.chart.off('click');
        this.chart.on('click', (params) => {
          this.$emit('click', params);
        });


        this.chart.off('contextmenu');
        this.chart.on('contextmenu', (params) => {
          this.$emit('contextmenu', params);
        });

        this.chart.off('mousedown');
        this.chart.on('mousedown', (params) => {
          this.$emit('mousedown', params);
        });

        this.chart.off('mouseover');
        this.chart.on('mouseover', (params) => {
          this.$emit('mouseover', params);
        });

        this.chart.off('globalout');
        this.chart.on('globalout', (params) => {
          this.$emit('globalout', params);
        });
      });
    },
    handleResize () {
      if (this.chart) {
        this.chart.resize();
      }
    },
  },
  mounted () {
    this.$nextTick(() => {
      this.renderDom();
      // 创建 ResizeObserver 实例
      this.resizeObserver = new ResizeObserver(() => {
        this.handleResize(); // 当尺寸变化时调用 resize
      });
      // 观察图表容器的尺寸变化
      this.resizeObserver.observe(this.$refs.chart);
    });
  },
  beforeDestroy () {
    this.removeResizeListener(); // 移除resize监听器
    if (this.resizeObserver) {
      this.resizeObserver.disconnect(); // 清理观察器
    }
    if (this.chart) {
      this.chart.dispose();
      this.chart = null;
    }
  },
  watch: {
    option: {
      handler (val, oldVal) {
        this.$nextTick(() => {
          this.renderChart();
        });
      },
      deep: true,
    },
  },
};
</script>

<style lang="less" scoped></style>
