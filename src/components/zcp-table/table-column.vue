<template>
    <!-- 选择列 -->
    <el-table-column 
        v-if="item.type == 'selection'"
        :key="item.code"
        :type="item.type" 
        :reserve-selection="item.reserveSelection"
    >
    </el-table-column>

    <el-table-column  
        v-else
        :type="item.type" 
        :prop="item.code"
        :key="item.code"
        :label="item.name" 
        :align="item.align || option.align"
        :header-align="item.headerAlign || option.headerAlign "
        :width="item.width" 
        :min-width="item.mWidth"
        :fixed="item.fixed" 
        :show-overflow-tooltip="item.overflowTooltip"
        :sortable="item.sortable"
        v-bind="item.attr"
        v-on="item.listener"
        
    >
        <template v-if="item.children && item.children.filter(item => !item.hidden).length > 0 ">
            <table-column  
                v-for="v in item.children.filter(item => !item.hidden)"
                :key="v.code"
                :item="v" 
                :option="option" 
            >
                <template v-for="(val , code) in $scopedSlots" :slot="code" slot-scope="scope">
                    <slot :name="code" v-bind="{ ...scope }" ></slot>
                </template>
            </table-column>
        </template>


        <template :slot="item.headerFormatter ? 'header' : ''" slot-scope="scope">
            <slot :name="`header-${item.code}`" v-bind="{ ...scope }"></slot>
        </template>

        <template  slot-scope="scope" >
            <template v-if="item.type == 'index'">
                <span >
                    {{ scope.$index + (option.pagination.pageIndex - 1) * option.pagination.pageRowSize + 1 }}
                </span>
            </template>
            <template v-else-if="item.type == 'link'">
                <el-button 
                    type="text" 
                    size="mini"
                    @click.stop="buttonFunc(item.code, scope.row)"
                >
                    {{  item.linkText ? item.linkText : option.data[scope.$index][item.code] }} 
                </el-button>
            </template>
            <template v-else-if="item.type == 'custom'">
                <slot :name="item.code" v-bind="{ ...scope }" ></slot>
            </template>

            <template v-else-if="item.type == 'tag'">
                <el-tag 
                    v-for="v in item.tagList"
                    :key="v.code" 
                    :type="v.getType && v.getType(v , option.data[scope.$index][item.code] , option.data[scope.$index])"
                    :color="v.getColor && v.getColor(v , option.data[scope.$index][item.code] , option.data[scope.$index])"
                    v-bind="{
                        ...v.attrs
                    }"
                    @click.stop="buttonFunc(v.code, scope.row)"
                >
                    {{  option.data[scope.$index][item.code] }}
                </el-tag>
            </template>

            <template v-else-if="item.type == 'button-group'">
                <template v-for="v in item.buttonList">
                    <template v-if="v.elem == 'drop-menu'">
                        <!-- 下拉列表里没有下拉选项隐藏下拉列表 -->
                        <el-dropdown  v-if="!!v.option.find(dropDownItem => (!dropDownItem.getHidden || !(dropDownItem.getHidden && dropDownItem.getHidden(dropDownItem , option.data[scope.$index]))))" >
                            <span class="button-group-el-dropdown-link">
                                {{ v.name || "更多" }}<i class="el-icon-arrow-down el-icon--right"></i>
                            </span>
                            <el-dropdown-menu slot="dropdown">
                                <el-dropdown-item 
                                    v-for="dropDownItem in v.option"
                                    v-bind="{ ...dropDownItem.attrs }"
                                    :key="dropDownItem.code"
                                >
                                    <el-button 
                                        v-if="!dropDownItem.getHidden || !(dropDownItem.getHidden && dropDownItem.getHidden(dropDownItem , option.data[scope.$index]))"
                                        type="text" 
                                        size="mini" 
                                        :disabled="dropDownItem.getDisabled && dropDownItem.getDisabled(dropDownItem , option.data[scope.$index])"
                                        @click="buttonFunc(dropDownItem.code, scope.row)"
                                    >{{ dropDownItem.name }}</el-button>
                                </el-dropdown-item>
                            </el-dropdown-menu>
                        </el-dropdown>
                    </template>
                    <template v-else>
                        <el-button 
                            v-if="!v.getHidden || !(v.getHidden && v.getHidden(v , option.data[scope.$index]))"
                            :key="v.code" 
                            :type="v.type || 'text'"
                            :disabled="v.getDisabled && v.getDisabled(v , option.data[scope.$index])"
                            v-bind="{
                                ...v.attrs
                            }"
                            @click.stop="buttonFunc(v.code, scope.row)"
                        >
                            {{ v.name }}
                        </el-button>
                    </template>
                </template> 
            </template>

            <template v-else-if="item.type == 'custom'">
                <slot :name="item.code" v-bind="{ ...scope }" ></slot>
            </template>
            
            <!-- 自定义编辑列 -->
            <template v-else-if="item.type == 'edit' && renderEditCol" >
                <div 
                    :class="[ `column__edit` , {
                        'is-edit': !!scope.row[`${item.code}__isEdit`] 
                    }]" 
                    @click.stop="openCell(item.code , scope.row , scope)"
                    v-if="!scope.row[`${item.code}__isEdit`]"
                    :key="colKey"
                >    
                    {{scope.row[item.code] }}
                </div>
                <div :key="colKey + '_edit'"  v-else v-zcp-lib-clickoutside="clickoutside">
                    <el-input 
                        ref="input"
                        v-model="scope.row[item.code]" 
                        size="small" 
                        @click.native.stop=""
                        @change="editCell(item.code , scope.row , scope)"
                    ></el-input>
                </div>
            </template>

            <template v-else>
                {{scope.row[item.code] }}  
            </template>
        </template>


    </el-table-column> 

</template>


<script>

    export default {
        name:"tableColumn",
        data(){

            return {

                renderEditCol:true,
                colKey:(new Date()).valueOf()
            }

        },
        props:{

            item:{
                type:Object,
                default:() => ({})
            },
            option:{
                type:Object,
                default:() => ({})
            }

        },
        computed:{

            owner() {
                let parent = this.$parent;
                while (parent && !parent.tableId) {
                    parent = parent.$parent;
                }
                return parent;
            }

        },
        methods:{

            buttonFunc(col , row){

                this.owner.$parent.buttonFunc(col , row);

            },
            editCell(col , row , scope){

                this.owner.$parent.editCell(col , row[col] , row , scope);
            },
            async openCell(col , row){

                Object.assign(row , { [`${col}__isEdit`] : !row[`${col}__isEdit`] });

                this.colKey = (new Date()).valueOf();

            },
            async clickoutside(col , row , scope ){

               
                this.option.data.forEach(item => {
                    item[`${this.item.code}__isEdit`] = false;
                })

                this.colKey = (new Date()).valueOf();

            }

        },
        mounted(){
           
        }



    }


</script>

<style lang="less">

    .button-group-el-dropdown-link{

        color:var(--primary-color,#409EFF);
        cursor: pointer;
        font-size:12px;
        margin-left:8px;
    }

</style>
