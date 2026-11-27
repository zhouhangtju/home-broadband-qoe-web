<template>
  <div
    :class="['zcp-table']"
    :style="{
      height: option.height || 'unset',
    }"
  >
    <div
      :class="[
        'zcp-table-wrapper',
        `line-space--${option.lineSpaceType}`,
        {
          'no-pagination-table': option.pagination.show === false,
        },
      ]"
      :style="{
        height: tableHeight,
      }"
    >
      <el-table
        ref="table"
        :data="option.data"
        :rowKey="option.rowKey"
        :height="option.height"
        :border="option.border"
        @selection-change="handleSelectionChange"
        @header-dragend="handleHeaderDragend"
        :highlight-current-row="option.highlightCurrentRow"
        :key="tableId"
        v-bind="{
          'span-method': mergeCells,
          ...option.attrs.table,
        }"
        v-on="option.listeners.table"
      >
        <!-- 展开列 -->
        <el-table-column type="expand" v-if="option.enableExpand">
          <template slot-scope="scope">
            <slot name="expand" v-bind="{ ...scope }"></slot>
          </template>
        </el-table-column>

        <!-- 表格列 -->

        <table-column
          v-for="(item, index) in option.header.filter((item) => !item.hidden)"
          :item="item"
          :key="`table-column-${item.code}`"
          :option="option"
        >
          <template
            v-for="(val, code) in $scopedSlots"
            :slot="code"
            slot-scope="scope"
          >
            <slot :name="code" v-bind="{ ...scope }"></slot>
          </template>
        </table-column>
      </el-table>
    </div>
    <div v-if="!option.pagination.show === false" class="zcp-table-pagination">
      <el-pagination
        background
        v-bind="option.attrs.pagination"
        v-on="option.listeners.pagination"
        :class="[`pagination-position__${option.pagination.position}`]"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="option.pagination.pageIndex"
        :pager-count="option.pagination.pagerCount"
        :page-size="option.pagination.pageRowSize"
        :page-sizes="option.pagination.sizes"
        :layout="option.pagination.layout"
        :total="option.pagination.total"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import tableColumn from './table-column.vue'
// import Sortable from 'sortablejs';
import { cloneDeep } from 'lodash'
import { mergeDefaultTableCfg } from './default-config.js'

export default {
  name: 'zcpTable',
  data() {
    return {
      currentSelectList: [],
      currentUnSelectList: [],
      timer: null,
      tableId: null,
    }
  },
  props: {
    option: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    tableColumn,
  },
  computed: {
    tableData() {
      return []
    },
    tableHeight() {
      return this.option?.height
        ? this.option?.pagination?.show === false
          ? '100%'
          : 'calc(100% - 48px)'
        : 'unset'
    },
  },
  methods: {
    renderTable() {
      // this.columnDrop();
      // this.rowDrop();
    },
    ///拖拽行
    // rowDrop(){

    //     if(!this.option.enableRowDrop) return;

    //     const tbody = this.$refs["table"].$el.querySelector(".el-table__body tbody");

    //     Sortable.create(tbody, {
    //         handle:this.option?.rowDrop?.handle,
    //         onEnd: ({ newIndex, oldIndex }) => {
    //             const currRow = this.option.data.splice(oldIndex, 1)[0];
    //             this.option.data.splice(newIndex, 0, currRow);
    //             this.$emit("rowDropEnd", { newIndex, oldIndex });
    //         }
    //     })

    // },
    ///拖拽列
    // columnDrop(){

    //     const wrapperTr = this.$refs["table"].$el.querySelector('.el-table__header-wrapper tr');
    //     const self = this;

    //     Sortable.create(wrapperTr, {
    //         animation: 180,
    //         delay: 0,
    //         onEnd:({ newIndex, oldIndex }) => {

    //             const oldItem = this.option.header[oldIndex];

    //             this.option.header.splice(oldIndex, 1)
    //             this.option.header.splice(newIndex, 0, oldItem);
    //             this.doLayout();
    //         }
    //     })

    // },
    handleCurrentChange(val) {
      this.option.pagination.pageIndex = val
      this.handleFunc('handleCurrentChange', val)
    },
    handleSizeChange(val) {
      let { total, pageIndex } = this.option.pagination ?? {}
      this.option.pagination.pageRowSize = val
      ///如果切换了每页显示条数，总页数小于当前页，则不调用翻页改变,
      ///el-table会自动调用handleCurrentChange方法 变成新页尺寸页码最大值
      ///触发handleSizeChangeToLastPage方法
      if (Math.ceil(total / val) < pageIndex) {
        this.handleFunc('handleSizeChangeToLastPage', val)
        return
      }

      this.handleFunc('handleSizeChange', val)
    },
    handleSelectionChange(val) {
      this.option.selectOption = val
      this.handleFunc('handleSelectionChange', val)
    },
    handleHeaderDragend() {
      this.$nextTick(() => {
        this.$refs['table']?.doLayout()
      })
    },
    handleFunc(type, val) {
      //this.setSelection(type,val);
      this.$emit('handleFunc', type, val)
    },
    buttonFunc(col, cfg, type) {
      this.$emit('buttonFunc', col, cfg, type)
    },
    editCell(col, val, row, scope) {
      this.$emit('editCell', col, val, row, scope)
    },
    doLayout() {
      this.$nextTick(() => {
        this.$refs['table']?.doLayout()
      })
    },
    toggleSelection(rows) {
      if (rows) {
        rows.forEach((row) => {
          this.$refs.table.toggleRowSelection(row)
        })
      } else {
        this.$refs.table.clearSelection()
      }
    },
    getTableColList() {
      return this.option.header ?? []
    },
    setTableColHidden(hiddenList) {
      ////根据编码隐藏
      this.option.header.forEach((item) => {
        item.hidden = hiddenList.includes(item.code)
      })
    },
    mergeCells({ row, column, rowIndex, columnIndex }) {
      if (!this.option?.mergeCell?.enable) {
        return { rowspan: 1, colspan: 1 }
      }

      ///合并单元格
      let data = this.option.data

      let { cols = [], rows = [] } = this.option?.mergeCell ?? {}
      let [mergeCol, mergeRow] = [cols, rows]

      let mergeColOpt = mergeCol.map((item, index) => {
        ///计算合并列的重复次数
        let repeatNum = data.reduce((pre, next, arr, i) => {
          let key = mergeCol
            .filter((fv, fi) => fi <= index)
            .map((mv, mi) => next[mv])
            .join('_')

          pre[key] ? pre[key]++ : (pre[key] = 1)
          return pre
        }, {})

        repeatNum = Object.keys(repeatNum).map((item) => ({
          name: item,
          num: repeatNum[item],
        }))

        repeatNum = repeatNum.map((item, index) => ({
          ...item,
          index:
            index == 0
              ? 0
              : repeatNum
                  .filter((v, i) => i < index)
                  .map((item) => item.num)
                  .reduce((pre, next) => pre + next, 0),
        }))

        return {
          name: item,
          repeatNum,
        }
      })

      let mergeRowOpt = data.map((item, index) => {
        let repeatNum = mergeRow.reduce((pre, next, index, arr) => {
          if (pre.length != 0 && item[next] == item[arr[index - 1]]) {
            pre[index] = 0
            let pi = 1
            for (pi = 1; pi < pre.length && pre[index - pi] == 0; pi++);
            pre[index - pi]++
          } else {
            pre[index] = 1
          }

          return pre
        }, [])

        return {
          rowIndex: index,
          repeatNum,
        }
      })

      let rowspan = 0,
        colspan = 0

      for (let index = 0; index < mergeColOpt.length; index++) {
        let item = mergeColOpt[index]

        if (item.name === column.property) {
          item.repeatNum.forEach((v, i) => {
            if (rowIndex == v.index) {
              rowspan = v.num
              colspan = 1
            }
          })
        }
      }

      if (!mergeCol.includes(column.property) && rowspan == 0 && colspan == 0) {
        rowspan = 1
        colspan = 1
      }

      mergeRowOpt.forEach((item) => {
        if (
          item.rowIndex == rowIndex &&
          mergeRow.indexOf(column.property) >= 0
        ) {
          colspan = item.repeatNum[mergeRow.indexOf(column.property)]
        }
      })

      return {
        rowspan,
        colspan,
      }
    },
  },
  created() {
    ///合并默认数据
    mergeDefaultTableCfg(this.option)

    Object.assign(this.option, cloneDeep(this.option))
  },
  async mounted() {
    await this.$nextTick()

    this.tableId = new Date().valueOf()

    this.renderTable()
  },
  watch: {
    'option.header': {
      handler(val, oldVal) {
        this.tableId = new Date().valueOf()
        this.doLayout()
      },
      deep: true,
    },
  },
}
</script>

<style lang="less" scoped>
.zcp-table {
  position: relative;
  width: 100%;
  height: 100%;
  .zcp-table-wrapper {
    // height: calc(100% - 48px);
    &.no-pagination-table {
      // height: 100%;
    }

    .el-table__cell {
      padding: 4px 0;
    }
    ///紧凑
    &.line-space--compact {
      /deep/ .el-table {
        .el-table__cell {
          padding: 2px 0;
        }
      }
    }
    ///宽松
    &.line-space--loose {
      /deep/ .el-table {
        .el-table__cell {
          padding: 8px 0;
        }
      }
    }
  }

  .zcp-table-pagination {
    height: 48px;
    margin-top: 16px;
    & > .pagination-position__right {
      float: right;
    }
  }

  /deep/ .el-table {
    // height: 100% !important;
    .el-table__header {
      th {
        background-color: var(--el-table-row-hover-bg-color, #f4f5f8);
        color: var(--el-table-header-text-color, rgba(0, 0, 0, 0.7));
      }
    }

    .el-table__cell {
      &.el-table-column--selection {
        & > .cell {
          text-align: center;
          padding: 0px;
          &.el-tooltip {
            min-width: 48px;
          }
        }
      }

      & > .cell {
        &.el-tooltip {
          width: 100% !important;
          padding: 0 8px;
        }
      }
    }

    th .gutter {
      display: table-cell !important;
    }

    .el-table__body-wrapper {
      tr:nth-child(2n) {
        background-color: var(--el-table-row-hover-bg-color, #f8f9fa);
      }
    }

    .el-table__fixed-body-wrapper {
      tr:nth-child(2n) {
        background-color: var(--el-table-row-hover-bg-color, #f8f9fa);
      }
    }

    th {
      color: var(--el-table-header-text-color, rgba(0, 0, 0, 0.7));
      color: rgba(0, 0, 0, 0.7);
    }

    tr {
      color: var(--el-table-header-text-color, rgba(0, 0, 0, 0.7));
      font-weight: normal;
    }

    td,
    th {
      padding: 4px 0px;
    }

    .column__edit {
      min-height: 24px;
      position: relative;
      transition: padding 0.1s ease-in-out;
      &:hover {
        cursor: pointer;
        border-radius: 4px;
        border: 1px solid #ccc;
        padding: 0px 8px;
        &::after {
          position: absolute;
          content: '\e78c';
          font-family: element-icons !important;
          right: 8px;
        }
      }
    }

    .el-table__fixed-right {
      // height: auto !important;
      bottom: 16px; // 不加这个会看不到表头
    }
  }
}
</style>
