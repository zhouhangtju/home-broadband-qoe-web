<template>
    <div class="box-100  page-404" >
        <el-image :src="src"></el-image>
        <h3>页面未找到，请联系管理员</h3>
    </div>
</template>




<script>
  export default {
    data() {
      return {
        src: require("@/assets/image/404.png")
      }
    }
  }
</script>

<style lang="less" scoped>

    .page-404{

        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;

    }

</style>