import Vue from "vue"
import zcpForm from "@/components/zcp-form";
import zcpTable from "@/components/zcp-table";
import commonChart from "@/components/common-chart";

[zcpForm, zcpTable, commonChart].forEach(item => {
    if (item.name) {
        Vue.component(item.name, item);
    }
})



