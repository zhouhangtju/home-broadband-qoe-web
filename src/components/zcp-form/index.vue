<template>
  <div class="zcp-form">
    <div v-if="!onlyLook">
      <div
        :class="[
          'zcp-form-wrapper',
          { 'is-collapsed': collapsed, 'enable-collapse': enableCollapse },
        ]"
        :style="{
          '--form-collapsed-height': collapsedWidth + 'px',
          '--form-height': getFormHeight() + 'px',
        }"
      >
        <el-form
          ref="form"
          class="form-container demo-form-inline"
          :label-width="cfg.labelWidth + 'px'"
          :label-position="cfg.labelPosition"
          size="small"
          :model="ListModelForm"
          :rules="{ ...option.rules }"
          :validate-on-rule-change="cfg.validateOnRuleChange"
        >
          <el-row v-for="(rowItem, rowIndex) in option.row" :key="rowIndex">
            <el-col
              v-for="item in rowItem.filter((item) => !item.hidden)"
              :ref="`col-${item.code}`"
              :class="[
                `zcp-form-col-${item.elem}`,
                `zcp-form-col-${item.code}`,
              ]"
              :span="item.col"
              :key="item.code"
              :offset="item.offset"
            >
              <el-form-item
                :label="item.name"
                v-if="
                  item.elem !== 'button' && item.elem !== 'buttonTemplateOne'
                "
                :label-width="item.labelWidth + 'px'"
                :prop="item.code"
              >
                <div
                  v-if="item.elem == 'text'"
                  class="zcp-form-item-text"
                  :ref="`elem-${item.code}`"
                  :title="item.title"
                  :style="{
                    ...(item.suffix
                      ? {
                          width: `calc( 100% - ${item.suffixWidth}px)`,
                        }
                      : {}),
                  }"
                >
                  <div v-html="item.value"></div>
                </div>

                
                  <zcp-comp-item
                    :item="item"
                    :option="option"
                    :style="{
                      ...(item.suffix
                        ? {
                            width: `calc( 100% - ${item.suffixWidth}px)`,
                          }
                        : {}),
                    }"
                    :ref="`zcp-comp-item-${item.code}`"
                    @changeElem="changeElem"
                  >
                    <template
                      v-for="(val, code) in $scopedSlots"
                      :slot="code"
                      slot-scope="scope"
                    >
                      <slot :name="code" v-bind="{ ...scope }"></slot>
                    </template>
                  </zcp-comp-item>
             
                <!-- 自定义组件 -->
                <component
                  v-if="item.elem == 'component'"
                  v-model="item.value"
                  v-bind="item.attr"
                  v-on="item.listener"
                  :is="item.componentName"
                  :ref="`elem-${item.code}`"
                  :style="{
                    ...(item.suffix
                      ? {
                          width: `calc( 100% - ${item.suffixWidth}px)`,
                        }
                      : {}),
                  }"
                >
                  <slot :name="item.code" :cfg="item"></slot>
                </component>
                <!-- 自定义组件-->

                <!-- 自定义插槽 -->

                <slot
                  v-if="item.elem == 'custom'"
                  :name="item.code"
                  :ref="`elem-${item.code}`"
                  :style="{
                    ...(item.suffix
                      ? {
                          width: `calc( 100% - ${item.suffixWidth}px)`,
                        }
                      : {}),
                  }"
                ></slot>

                <!-- 自定义插槽 -->

                <!-- 后缀 -->
                <div
                  v-if="item.suffix"
                  class="form-item-elem-suffix"
                  :style="{ width: item.suffixWidth + 'px' }"
                  :ref="`suffix-${item.code}`"
                >
                  <!--                                        <span v-if="item.hasOwnProperty('textSuffix')"-->
                  <!--                                              style="color:var(&#45;&#45;el-text-color-regular);font-size: 14px;text-align: left;"-->
                  <!--                                              v-html="item.textSuffix"></span>-->
                  <slot :name="`suffix-${item.code}`"></slot>
                </div>
              </el-form-item>

              <div
                v-if="item.elem == 'button'"
                class="button-group"
                v-bind="item.attr"
              >
                <el-button
                  v-for="buttonItem in item.option"
                  v-bind="buttonItem.attr"
                  :key="buttonItem.code"
                  :type="buttonItem.type || 'primary'"
                  :size="buttonItem.size || 'mini'"
                  @click="buttonFunc(buttonItem.code, buttonItem)"
                  >{{ buttonItem.name }}
                </el-button>
              </div>

              <!-- 固定功能按钮key： ['search','more','reset']-->
              <div
                v-if="item.elem === 'buttonTemplateOne'"
                class="button-group"
              >
                <el-button
                  v-if="item.codes.includes('search')"
                  type="primary"
                  size="small"
                  :loading="item.loading || false"
                  @click="buttonFunc('search', null)"
                  >查询
                </el-button>
                <el-button
                  v-if="item.codes.includes('more')"
                  class="more-btn"
                  type="default"
                  size="small"
                  @click="buttonFunc('more', null)"
                  >更多查询
                  <i
                    :class="[
                      collapsed ? 'el-icon-arrow-down' : 'el-icon-arrow-up',
                    ]"
                  ></i>
                </el-button>
                <el-button
                  v-if="item.codes.includes('reset')"
                  style="
                    width: 32px;
                    height: 32px;
                    margin-left: 8px;
                    padding: 0;
                  "
                  icon="el-icon-refresh"
                  @click="buttonFunc('reset', null)"
                ></el-button>
              </div>

              <!-- <div  v-if="item.elem == 'custom' && item.labelHidden" >
                                              <slot  :name="item.code"></slot>
                                          </div> -->
            </el-col>
          </el-row>
        </el-form>
      </div>
      <el-divider v-if="visibleCollapseBar">
        <slot name="collapsed-divider" :collapsed="collapsed">
          <div class="zcp-form-collapsed-button" @click="toggleCollapse()">
            <slot name="collapsed-button" :collapsed="collapsed">
              <slot name="collapsed-text" :collapsed="collapsed">
                <span>{{ collapsed ? '更多' : '收起' }}</span>
              </slot>
              <i
                :class="[collapsed ? 'el-icon-arrow-down' : 'el-icon-arrow-up']"
              ></i>
            </slot>
          </div>
        </slot>
      </el-divider>
    </div>
    <div v-else>
      <el-row
        v-for="(rowItem, rowIndex) in option.row"
        :key="rowIndex"
        style="display: flex; align-items: stretch"
      >
        <el-col
          v-for="(item, index) in rowItem.filter((item) => !item.hidden)"
          :ref="`col-${item.code}`"
          :class="[`zcp-form-col-${item.elem}`, `zcp-form-col-${item.code}`]"
          :span="item.col"
          :key="item.code"
          :offset="item.offset"
        >
          <div
            style="
              display: flex;
              align-items: stretch;
              height: 100%;
              min-height: 38px;
            "
          >
            <div
              :style="{
                display: 'flex',
                alignItems: 'center',
                width:
                  (item.labelWidth === '90' || item.labelWidth === 90
                    ? '180'
                    : item.labelWidth) + 'px',
                padding:'8px 10px',
                background: '#FAFAFA',
                fontSize: '14px',
                color: '#666',
                borderBottom: '1px solid #E4E7ED',
                borderLeft: index === 0 ? '1px solid #E4E7ED' : '',
                borderTop: rowIndex === 0 ? '1px solid #E4E7ED' : '',
              }"
            >
              {{ item.name }}
            </div>
            <div
              :style="{
                display: 'flex',
                alignItems: 'center',
                width: `calc(100% - ${
                  (item.labelWidth === '90' || item.labelWidth === 90
                    ? '180'
                    : item.labelWidth) + 'px'
                })`,
                padding:'8px 10px',
                fontSize: '14px',
                borderBottom: '1px solid #E4E7ED',
                borderLeft: '1px solid #E4E7ED',
                borderTop: rowIndex === 0 ? '1px solid #E4E7ED' : '',
                borderRight: '1px solid #E4E7ED',
              }"
            >
              {{ findShowValue(item) }}
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import { cloneDeep } from 'lodash'
import {
  mergeDefaultFormCfg,
  defaultFormItemCfg,
  defaultCommonFormItemCfg,
} from './default-config.js'
import zcpCompItem from './zcp-comp-item'
import ResizePolyfill from 'resize-observer-polyfill'

export default {
  name: 'zcpForm',
  data() {
    return {
      ListModelForm: {},
    }
  },
  props: {
    option: {
      type: Object,
      default: () => ({}),
    },
    onlyLook: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    enableCollapse() {
      return !!this.option?.collapse?.enable
    },
    visibleCollapseBar() {
      return this.enableCollapse && !!this.option?.collapse?.barVisible
    },
    collapsed() {
      ///已经折叠
      return !!this.option?.collapse?.collapsed
    },
    collapsedWidth() {
      return this.option?.collapse?.collapsedWidth ?? 40
    },
    cfg() {
      return this.option?.option ?? {}
    },
  },
  components: {
    zcpCompItem,
  },
  methods: {
    findShowValue(item) {
      if (!item.value) {
        return ''
      }
      if (item.elem === 'select') {
        const v = item.option.find((e) => e.value === item.value)
        return v?.name ?? ''
      }
      return typeof item.value === 'string' || typeof item.value === 'number'
        ? item.value
        : item.value.toString()
    },

    renderForm() {
      this.renderFormCache()
      this.renderFormModel()
    },
    renderFormCache() {
      this.option.row.forEach((row, index) => {
        row.forEach((item, i) => {
          if (item.code === 'select') {
            item.cacheAllOption = item.option ?? []
          }
        })
      })
    },
    changeElem(id, val, elemOption, other) {
      this.$emit('changeElem', id, val, elemOption, other)
      this.$nextTick(() => {
        this.$refs['form'].validateField(id)
      })
    },
    buttonFunc(id, buttonOption) {
      this.$emit('buttonFunc', id, buttonOption)
    },
    getFormData() {
      let option = {}

      this.option.row.forEach((row, index) => {
        row.forEach((item, i) => {
          let { value } = {
            ...defaultCommonFormItemCfg,
            ...defaultFormItemCfg(item),
          }

          let val = item.value ?? value

          option[item.code] = val
        })
      })

      return option
    },
    getSelectOption(code) {
      let obj = []

      this.option.row.forEach((row, index) => {
        row.forEach((item, i) => {
          if (item.elem == 'select' && item.code == code) {
            if (!item.multiple) {
              obj = item.option.filter((v) => v.value == item.value)
            } else {
              obj = item.option.filter((v) => item.value.indexOf(v.value) >= 0)
            }
          }

          if (item.elem == 'cascader' && item.code == code) {
            const refName = `zcp-comp-item-${item.code}`

            obj = (
              this.$refs[refName]?.[0]?.$children?.[0]?.getCheckedNodes?.() ??
              []
            ).filter((item) => item)
          }
        })
      })

      return obj
    },
    getItemOption(code) {
      let obj = {}

      this.option.row.forEach((row, index) => {
        row.forEach((item, i) => {
          if (item.code == code) {
            obj = cloneDeep(item)
          }
        })
      })

      return obj
    },
    renderFormModel() {
      let model = {}

      this.option.row.forEach((item, index) => {
        item.forEach((v, i) => {
          let { value } = {
            ...defaultCommonFormItemCfg,
            ...defaultFormItemCfg(v),
          }

          model[v.code] = v.value ?? value
        })
      })

      this.ListModelForm = model
    },
    setFormOption(option) {
      let opt = [...option]

      this.option.row.forEach((item) => {
        item.forEach((v) => {
          let obj = opt.find((f) => f.code == v.code)

          if (obj) {
            Object.assign(v, { ...obj })
          }

          if (v.elem === 'select') {
            v.cacheAllOption = v.option ?? []
          }
        })
      })
    },
    validForm() {
      //check false 不检验

      return new Promise((resolve, reject) => {
        this.$refs['form'].validate((valid) => {
          if (valid) {
            resolve(true)
          } else {
            resolve(false)
          }
        })
      })
    },
    resetForm() {
      this.$refs['form'].resetFields()

      this.option.row.forEach((item, index) => {
        item.forEach((v) => {
          let { value } = {
            ...defaultCommonFormItemCfg,
            ...defaultFormItemCfg(v),
          }

          v.value = v.defaultVal ?? value
        })
      })
    },
    locationFormItem(code) {},
    toggleCollapse() {
      this.option.collapse.collapsed = !this.option?.collapse?.collapsed
    },
    getFormHeight() {
      return (
        parseInt(
          this.$refs?.['form']?.$el?.getBoundingClientRect?.()?.height ?? 0
        ) + (this.visibleCollapseBar ? 16 : 0)
      )
    },
    handleFormResize() {
      if (this.$el) {
        if (window.resizeObserver) {
          return window.resizeObserver
        }

        let observer = window.resizeObserver

        if (!observer) {
          observer = ResizePolyfill
        }

        const resizeObserver = new observer((list) => {
          this.$emit('resize')
        })

        resizeObserver.observe(
          this.$el,
          // attributes: 监听属性变化  subtree：监听子元素变化
          { attributes: true, subtree: true }
        )
      }
    },
    mergeFormCfg() {
      mergeDefaultFormCfg(this.option)
      Object.assign(this.option, cloneDeep(this.option))
    },
    clearValidate(props) {
      this.$refs['form'].clearValidate(props)
    },
  },
  created() {
    ///合并默认数据
    mergeDefaultFormCfg(this.option)

    Object.assign(this.option, cloneDeep(this.option))
  },
  async mounted() {
    await this.$nextTick()

    this.handleFormResize()

    this.renderForm()
  },
  watch: {
    'option.row': {
      handler(val, oldVal) {
        this.renderForm()
      },
      deep: true,
    },
  },
}
</script>

<style lang="less">
.zcp-form {
  width: 100%;
  height: 100%;
  position: relative;

  .zcp-form-wrapper {
    &.enable-collapse {
      // max-height:100%;
      height: var(--form-height);
      transition: height 0.4s ease-in-out;
      overflow: hidden;

      &.is-collapsed {
        height: var(--form-collapsed-height, 48px);
      }
    }

    .el-form {
      .el-form-item {
        margin-bottom: 16px;

        .zcp-form-item-text {
          display: inline-block;
        }

        .el-form-item__content {
          width: auto;
          padding-right: 16px;
          height: auto;

          .form-item-elem-suffix {
            display: inline-block;
          }
        }

        .el-date-editor.el-input,
        .el-date-editor.el-input__inner {
          width: auto;
        }
      }

      .button-group {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        .more-btn {
          margin-left: 8px;
          padding: 0 10px;
          background-color: #f9f9f9;
          border: 1px solid #f9f9f9;
          &:hover,
          &:focus {
            background-color: #f5f5f5;
            border-color: #f5f5f5;
          }
        }
      }
    }
  }

  .el-divider {
    margin: 8px 0;

    .zcp-form-collapsed-button {
      cursor: pointer;
      color: var(--primary-color, #1890ff);

      i {
        margin-left: 8px;
      }
    }
  }

  .switchInText {
    .el-switch__label * {
      line-height: 1;
      font-size: 12px;
      display: inline-block;
    }

    .el-switch__label {
      position: absolute;
      display: none;
      color: #fff !important;
      font-size: 12px !important;
    }

    /*打开时文字位置设置*/

    .el-switch__label--right {
      z-index: 1;
      left: -4px;
    }

    /*关闭时文字位置设置*/

    .el-switch__label--left {
      z-index: 1;
      left: 20px;
    }

    /*显示文字*/

    .el-switch__label.is-active {
      display: block;
    }

    /*开关宽度*/

    .el-switch .el-switch__core,
    .el-switch .el-switch__label {
      width: 50px !important;
    }
  }
}
</style>
