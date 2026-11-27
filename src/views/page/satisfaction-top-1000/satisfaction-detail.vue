<template>
    <quality-detail :row="detailRow"></quality-detail>
</template>

<script>
import QualityDetail from "../network-quality-statistics/satisfaction-detail.vue";

export default {
    components:{ QualityDetail },
    props:{
        row:{
            type:Object,
            default:() => ({})
        }
    },
    computed:{
        detailRow(){
            return { ...this.row, userId:this.row.username };
        }
    }
}
</script>
