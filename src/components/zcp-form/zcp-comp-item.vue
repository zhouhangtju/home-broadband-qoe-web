<template>
    <!-- input 输入框 -->
    <el-tooltip 
        v-if="item.elem == 'input' && item.type != 'autocomplete' "
        class="item" effect="dark" :content="item.value" placement="top-start" 
        :disabled="!item.showTooltip || !item.value"
    >
        <el-input
            v-if="item.elem == 'input' && item.type != 'autocomplete' "    
            v-model="item.value"
            v-bind="item.attr"
            v-on="item.listener"
            :ref="`elem-${item.code}`"
            :type="item.type"
            :style="{ width:item.width ? (item.width + 'px') : '100%'  }"
            :maxlength="item.maxlength"
            :show-word-limit="item.showWordLimit"
            :show-password="item.showPassword"
            :autosize="item.autosize"
            :rows="item.rows"
            :readonly="item.readonly"
            :resize="item.resize"
            :disabled="item.disabled||option.option.disabled"
            :placeholder="item.placeholder"
            :clearable="item.clearable"
            :auto-complete="item.autocomplete||'off'"
            :autocomplete="item.autocomplete||'off'"
            @change="val => changeElem(item.code,val,item)"

        >
            <template slot="prepend">
                <slot :name="`input-prepend-${item.code}`"></slot>
            </template>
            <template slot="append">
                <slot :name="`input-append-${item.code}`"></slot>
            </template>
        </el-input>
    </el-tooltip>
    <!-- input 输入框 -->


    <!-- input 输入框 -->
    <el-autocomplete
        v-else-if="item.elem == 'input' && item.type == 'autocomplete'"
        v-model="item.value"
        v-bind="item.attr"
        v-on="item.listener"
        :ref="`elem-${item.code}`"
        :style="{ width:item.width ? (item.width + 'px') : '100%'  }"
        :fetch-suggestions="(val,cb) => changeElem(item.code,val,item,cb)"
        :disabled="item.disabled||option.option.disabled"
        :placeholder="item.placeholder"
        :popper-class="item.popperClass"
        :clearable="item.clearable"
        @select="val => changeElem(item.code,val,item,null)"
    ></el-autocomplete>
    <!-- input 输入框 -->

    <!-- inputNumber 计数器 -->
    <el-input-number
        v-else-if="item.elem == 'inputNumber'"
        v-model="item.value"
        v-bind="item.attr"
        v-on="item.listener"
        :ref="`elem-${item.code}`"
        :style="{ width:item.width ? (item.width + 'px') : '100%'  }"
        :disabled="item.disabled||option.option.disabled"
        :popper-class="item.popperClass"
        :min="item.min"
        :max="item.max"
        :precision="item.precision"
        :step="item.step"
        :controls-position="item.controlsPosition "
        @change="val => changeElem(item.code,val,item,null)"
    ></el-input-number>
    <!-- inputNumber 计数器 -->

    <!-- select 输入框 -->
    <el-select
        v-else-if="item.elem == 'select'"
        v-model="item.value"
        v-bind="item.attr"
        v-on="item.listener"
        :ref="`elem-${item.code}`"
        :style="{ width:item.width ? (item.width + 'px') : '100%' }"
        :disabled="item.disabled||option.option.disabled"
        :multiple="item.multiple"
        :filterable="item.filterable"
        :remote="item.remote"
        :placeholder="item.placeholder"
        :remote-method="query => item.remote && debounce(() => changeElem(item.code,query,item,'remote'),item.debounceTime)()"
        :collapse-tags="item.collapseTags"
        :clearable="item.clearable"
        @change="val => changeElem(item.code,val,item)"
        @visible-change="val => visibleChange(val , item.code,item)"
    >
        <template slot="prepend">
            <slot :name="`select-prepend-${item.code}`"></slot>
        </template>
        <template slot="append">
            <slot :name="`select-append-${item.code}`"></slot>
        </template>
        <el-option
            v-for="selectItem in item.option"
            :key="selectItem.value"
            :label="selectItem.name"
            :value="selectItem.value"
        >
            <div v-html="selectItem.html || selectItem.name"></div>
        </el-option>
    </el-select>
    <!-- select 输入框 -->

    <!-- date-picker 输入框 -->
    <el-date-picker
        v-else-if="item.elem == 'datePicker'"
        :type="item.type"
        v-model="item.value"
        v-bind="item.attr"
        v-on="item.listener"
        :ref="`elem-${item.code}`"
        :style="{ width:item.width ? (item.width + 'px') : '100%' }"
        :disabled="item.disabled||option.option.disabled"
        :placeholder="item.placeholder"
        :value-format="item.valueFormat"
        :format="item.format"
        :start-placeholder="item.startPlaceholder"
        :end-placeholder="item.endPlaceholder"
        :clearable="item.clearable"
        :picker-options="item.pickerOptions"
        @change="val => changeElem(item.code,val,item)"
    ></el-date-picker>
    <!-- date-picker 输入框 -->

    <!-- time-picker 输入框 -->
    <el-time-picker
        v-else-if="item.elem == 'timePicker'"
        v-model="item.value"
        v-bind="item.attr"
        v-on="item.listener"
        :is-range="item.isRange"
        :arrow-control="item.arrowControl"
        :ref="`elem-${item.code}`"
        :style="{ width:item.width ? (item.width + 'px') : '100%' }"
        :disabled="item.disabled||option.option.disabled"
        :placeholder="item.placeholder"
        :value-format="item.valueFormat"
        :format="item.format"
        :start-placeholder="item.startPlaceholder"
        :end-placeholder="item.endPlaceholder"
        :clearable="item.clearable"
        @change="val => changeElem(item.code,val,item)"
    ></el-time-picker>
    <!-- time-picker 输入框 -->

    <!-- switch 开关 -->
    <el-switch
        v-else-if="item.elem == 'switch'"
        v-model="item.value"
        v-bind="item.attr"
        v-on="item.listener"
        :ref="`elem-${item.code}`"
        :class="item.inText ? 'switchInText' : ''"
        :style="{ width:item.width ? (item.width + 'px') : '100%' }"
        :disabled="item.disabled||option.option.disabled"
        :active-text="item.activeText"
        :inactive-text="item.inactiveText"
        @change="val => changeElem(item.code,val,item)"
    ></el-switch>
    <!-- switch 开关 -->

    <!-- checkbox 选择框 -->
    <el-checkbox-group
        v-else-if="item.elem == 'checkbox'"
        v-model="item.value"
        v-bind="item.attr"
        v-on="item.listener"
        :ref="`elem-${item.code}`"
        :style="{ width:item.width ? (item.width + 'px') : '100%' }"
        :disabled="item.disabled||option.option.disabled"
        @change="val => changeElem(item.code,val,item)"
    >
        <component
            :is="item.type == 'button' ? 'el-checkbox-button' : 'el-checkbox'"
            v-for="checkboxItem in item.option"
            v-bind="checkboxItem.attr"
            v-on="checkboxItem.listener"
            :label="checkboxItem.value"
            :key="checkboxItem.value"
            :disabled="checkboxItem.disabled"
        >
            {{ checkboxItem.name }}
        </component>
    </el-checkbox-group>
    <!-- checkbox 选择框 -->

    <!-- radio 选择框 -->
    <el-radio-group
        v-else-if="item.elem == 'radio'"
        v-model="item.value"
        v-bind="item.attr"
        v-on="item.listener"
        :ref="`elem-${item.code}`"
        :style="{ width:item.width ? (item.width + 'px') : '100%' }"
        :disabled="item.disabled||option.option.disabled"
        @change="val => changeElem(item.code,val,item)"
    >
        <component
            :is="item.type == 'button' ? 'el-radio-button' : 'el-radio'"
            v-for="radioItem in item.option"
            v-bind="radioItem.attr"
            v-on="radioItem.listener"
            :label="radioItem.value"
            :key="radioItem.value"
            :disabled="radioItem.disabled"
        >
            {{ radioItem.name }}
        </component>
    </el-radio-group>
    <!-- radio 选择框 -->

    <!-- cascader 级联选择器 -->
    <el-cascader
        v-else-if="item.elem == 'cascader'"
        v-model="item.value"
        v-bind="item.attr"
        v-on="item.listener"
        :ref="`elem-${item.code}`"
        :options="item.options"
        :props="item.props || {}"
        :style="{ width:item.width ? (item.width + 'px') : '100%' }"
        :clearable="item.clearable"
        :filterable="item.filterable"
        @change="val => changeElem(item.code,val,item)"
    >
        <template slot-scope="scope">

            <slot :name="item.code" v-bind="{ ...scope }"></slot>
        </template>
    </el-cascader>
    <!-- cascader 级联选择器 -->
</template>


<script>

// import pinyin from "js-pinyin";
import {debounce} from "lodash";

export default {

    data() {

        return {}

    },
    props: {
        item: {
            type: Object
        },
        option: {
            type: Object
        }
    },
    methods: {

        // filterMethod(val){

        //     const item = this.item;

        //     const cacheAllOption = this.item?.cacheAllOption || item.option || [];

        //     const filterOption = cacheAllOption.filter(v =>
        //                                 ///文字匹配
        //                                 v.name.toLocaleUpperCase().indexOf(val.toLocaleUpperCase()) >=0 ||
        //                                 ///拼音匹配
        //                                 ( item?.filterByPinyin && pinyin.getFullChars(v.name).toLocaleUpperCase().indexOf(val.toLocaleUpperCase()) >=0 ) ||
        //                                 ( item?.filterByPinyin && pinyin.getCamelChars(v.name).toLocaleUpperCase().indexOf(val.toLocaleUpperCase()) >=0 )
        //                             );

        //     this.item.option = filterOption;

        //     this.item.filterMethod && this.item.filterMethod(val , item , filterOption , cacheAllOption);

        // },
        async visibleChange(visible, code, item) {
            if (item.elem == "select" && !visible && item.filterByPinyin) {
                await this.$nextTick();
                requestAnimationFrame(() => {
                    item.option = item.cacheAllOption || [];
                })
            }

            item.visibleChange && item.visibleChange(visible, item)
        },
        changeElem(id, val, elemOption, other) {
            this.$emit("changeElem", id, val, elemOption, other)
        },
        debounce

    },
    async mounted() {

        await this.$nextTick();

    }

}


</script>

