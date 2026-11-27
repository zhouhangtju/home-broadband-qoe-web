<template>
    <div class="layout-container box-100">
        <div class="nav-bar">
            <div class="logo"></div>
            <div class="menu-list">
                <div 
                    v-for="item in menuList"  
                    class="menu-list-item"
                >
                    <router-link :to="{ name:item.code}" tag="div">
                        {{item.name}}
                    </router-link>
                </div>    
            </div>
            <div class="logout" @click="logout"><i class="el-icon-switch-button"></i>登出</div>
        </div>
        <div class="app-main">
            <transition name="fade">
                <keep-alive>
                    <router-view/>
                </keep-alive>
            </transition>
        </div>    
    </div>
</template>

<script>

import { menuList } from "@/config/menu";
import { removeToken } from "@/utils/auth";

export default {
    data(){
        return {
            menuList
        }
    },
    methods:{
        logout(){
            removeToken();
            this.$router.push("/login")
        }
    }
}
</script>


<style lang="less" scoped>

    .layout-container{
        overflow: hidden;
        .nav-bar{
            height: 60px;
            background-color: #0052D9;
            display: flex;
            align-items: center;
            color:#fff;
            box-shadow: 0px 4px 10px 0px rgba(0, 0, 0, 0.06);
            .logo{
                position: absolute;
                left: 16px;
                top:10px;
                color:#fff;
                height: 40px;
                width: 126px;
                background-image: url(@/assets/image/yd-icon-2.png);
                background-size: 100% 100%;
            }

            .menu-list{
                height: 100%;
                position: absolute;
                left: 300px;
                top:0px;
                width: calc(100% - 500px);
                display: flex;
                justify-content: center;
                .menu-list-item{
                    height: 60px;
                    line-height: 60px;
                    // margin: 0 16px;
                    min-width: 120px;
                    padding: 0 8px;
                    text-align: center;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    &>div{
                        line-height: 36px;
                        height: 36px;  
                        padding: 0px 16px;
                        border-radius: 30px;
                        &:hover , &.router-link-exact-active{
                            background: #75A9FF;
                            
                            font-weight: bold;
                        }
                    }
                    
                }
            }

            .logout{
                position: absolute;
                right: 16px;
                font-weight: normal;
                font-size: 18px;
                cursor: pointer;
                i{
                    margin-right: 4px;
                    // color:#F56C6C;
                }
            }
        }

        .app-main{
            height: calc(100% - 60px);
        }   
        
        /* 淡入淡出效果 */
        .fade-enter-active, .fade-leave-active {
        transition: opacity 0.5s ease;
        }

        .fade-enter-from, .fade-leave-to {
        opacity: 0;
        }

    }

</style>