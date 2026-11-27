<template>
    <div class="quality-detail" v-loading="loading">
        <template v-if="hasDetail">
            <section class="summary-section">
                <div class="summary-main">
                    <div class="summary-item">
                        <span class="summary-label">质差类型</span>
                        <strong>{{ attribution.mainFaultType || '-' }}</strong>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">置信等级</span>
                        <el-tag size="mini" :type="confidenceTagType">{{ attribution.confidenceLevel || '-' }}</el-tag>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">有效证据</span>
                        <strong>{{ attribution.validEvidenceCount ?? 0 }} 项</strong>
                    </div>
                    <div class="flag-list">
                        <el-tag
                            v-for="item in faultFlags"
                            :key="item.label"
                            size="mini"
                            :type="item.active ? 'danger' : 'info'"
                            effect="plain"
                        >{{ item.label }}：{{ item.active ? '是' : '否' }}</el-tag>
                    </div>
                </div>

                <div class="evidence-grid">
                    <div class="evidence-item">
                        <div class="evidence-title">置信依据</div>
                        <div class="evidence-text" :title="attribution.confidenceBasis">
                            {{ attribution.confidenceBasis || '-' }}
                        </div>
                    </div>
                    <div class="evidence-item evidence-item-wide">
                        <div class="evidence-title">归因证据链</div>
                        <div class="evidence-text" :title="attribution.evidenceChain">
                            {{ attribution.evidenceChain || '-' }}
                        </div>
                    </div>
                    <!-- <div class="evidence-item evidence-item-wide">
                        <div class="evidence-title">Top5 归因因子</div>
                        <div class="evidence-text one-line" :title="attribution.top5Factors">
                            {{ attribution.top5Factors || '-' }}
                        </div>
                    </div> -->
                </div>
            </section>

            <section class="metrics-section">
                <div class="section-header">
                    <span>性能指标</span>
                    <span class="metric-count">共 {{ metrics.length }} 项</span>
                </div>
                <div class="metrics-form">
                    <div v-for="item in metrics" :key="item.name" class="metric-field">
                        <span class="metric-label" :title="item.name">{{ item.name }}</span>
                        <span class="metric-value" :title="formatMetricValue(item.value)">
                            {{ formatMetricValue(item.value) }}
                        </span>
                    </div>
                </div>
            </section>
        </template>

        <el-empty v-else-if="!loading" description="该用户不是质差用户"></el-empty>
    </div>
</template>

<script>
import * as NqsApi from "@/api/network-quality-statistics";

export default {
    props:{
        row:{
            type:Object,
            default:() => ({})
        }
    },
    data(){
        return {
            metrics:[],
            attribution:{},
            hasDetail:false,
            loading:false
        }
    },
    computed:{
        confidenceTagType(){
            return this.attribution.confidenceLevel === "高" ? "danger" : "warning";
        },
        faultFlags(){
            return [
                { label:"弱光", active:Boolean(this.attribution.weakLightFlag) },
                { label:"路由器低速率", active:Boolean(this.attribution.routerLowRateFlag) },
                { label:"组网低协商", active:Boolean(this.attribution.meshLowProtocolFlag) },
                { label:"路由器弱覆盖", active:Boolean(this.attribution.routerWeakCoverageFlag) }
            ];
        }
    },
    methods:{
        formatMetricValue(value){
            return value === null || value === undefined || value === "" ? "-" : String(value);
        },
        async renderOption(){
            this.loading = true;
            // 调用网络质量详情接口，获取质差用户指标及归因；非质差用户返回空数组。
            try {
                const res = await NqsApi.getSatisfactionListTableData({
                    datetime_str:this.row.datetime_str,
                    userId:this.row.userId
                });
                const detail = res?.data?.[0];
                this.hasDetail = Boolean(detail);
                this.attribution = detail?.attribution ?? {};
                this.metrics = detail?.metrics ?? [];
            } finally {
                this.loading = false;
            }
        }
    },
    mounted(){
        this.renderOption();
    }
}
</script>

<style lang="less" scoped>
.quality-detail{
    height:100%;
    min-height:0;
    padding:0 20px 20px;
    display:flex;
    flex-direction:column;
    overflow:hidden;
    color:#303133;

    .summary-section{
        flex:none;
        border-bottom:1px solid #ebeef5;
        padding-bottom:16px;
    }

    .summary-main{
        min-height:52px;
        display:flex;
        align-items:center;
        gap:24px;
        padding:10px 12px;
        background:#f6f8fb;
        border-left:3px solid #409eff;
    }

    .summary-item{
        display:flex;
        align-items:center;
        gap:8px;
        white-space:nowrap;
    }

    .summary-label,
    .metric-count{
        color:#909399;
        font-size:13px;
    }

    .flag-list{
        margin-left:auto;
        display:flex;
        flex-wrap:wrap;
        justify-content:flex-end;
        gap:6px;
    }

    .evidence-grid{
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:10px 24px;
        padding-top:14px;
    }

    .evidence-item-wide{
        grid-column:1 / -1;
    }

    .evidence-title{
        margin-bottom:4px;
        color:#606266;
        font-size:13px;
        font-weight:600;
    }

    .evidence-text{
        color:#606266;
        font-size:13px;
        line-height:20px;
        display:-webkit-box;
        -webkit-box-orient:vertical;
        -webkit-line-clamp:2;
        overflow:hidden;
        word-break:break-all;
    }

    .evidence-text.one-line{
        display:block;
        white-space:nowrap;
        text-overflow:ellipsis;
    }

    .metrics-section{
        flex:none;
        padding-top:14px;
    }

    .section-header{
        flex:none;
        height:30px;
        display:flex;
        align-items:flex-start;
        justify-content:space-between;
        font-size:14px;
        font-weight:600;
    }

    .metrics-form{
        display:grid;
        grid-template-columns:repeat(4, minmax(0, 1fr));
        border-top:1px solid #ebeef5;
        border-left:1px solid #ebeef5;
    }

    .metric-field{
        min-width:0;
        height:42px;
        display:grid;
        grid-template-columns:minmax(90px, 3fr) minmax(70px, 2fr);
        align-items:stretch;
        border-right:1px solid #ebeef5;
        border-bottom:1px solid #ebeef5;
        font-size:13px;
    }

    .metric-label,
    .metric-value{
        min-width:0;
        display:flex;
        align-items:center;
        padding:0 10px;
        overflow:hidden;
        white-space:nowrap;
        text-overflow:ellipsis;
    }

    .metric-label{
        color:#606266;
        background:#f7f8fa;
    }

    .metric-value{
        color:#303133;
        font-weight:500;
        border-left:1px solid #ebeef5;
    }

    /deep/ .el-empty{
        height:100%;
    }
}

@media (max-width:900px){
    .quality-detail{
        padding:0 12px 12px;
        overflow-y:auto;

        .summary-main{
            align-items:flex-start;
            flex-wrap:wrap;
            gap:10px 16px;
        }

        .flag-list{
            width:100%;
            margin-left:0;
            justify-content:flex-start;
        }

        .evidence-grid{
            grid-template-columns:1fr;
        }

        .evidence-item-wide{
            grid-column:auto;
        }

        .metrics-form{
            grid-template-columns:repeat(2, minmax(0, 1fr));
        }
    }
}

@media (max-width:560px){
    .quality-detail .metrics-form{
        grid-template-columns:1fr;
    }
}
</style>
