<template>
    <div class="login box-100">
        <div class="login-panel">
            <div class="title">
                创新院
            </div>
            <div class="login-form">
                <el-form ref="ListForm" :model="ListForm" :rules="rules" @keyup.enter.native="login">
                    <el-form-item prop="userName">
                        <el-input 
                            v-model="ListForm.userName" 
                            placeholder="请输入用户名" 
                            clearable 
                        ></el-input>
                    </el-form-item>
                    <el-form-item prop="passWord">
                        <el-input 
                            v-model="ListForm.passWord" 
                            placeholder="请输入密码" 
                            show-password 
                            clearable
                        ></el-input>
                    </el-form-item>
                </el-form>

                <div class="login-button">
                    <el-button type="primary"  @click.native.prevent="login" >登录</el-button>
                </div> 

            </div>    
        </div>
    </div>     
</template>


<script>

    import { setToken } from "@/utils/auth"

    export default {

        data(){

            return {

                ListForm:{

                    userName:"",
                    passWord:""

                },
                rules:{

                    userName:[
                        { required: true, message: '请输入用户名称', trigger: 'change' },
                    ],
                    passWord:[
                        { required: true, message: '请输入密码', trigger: 'change' },
                    ]
                },
            }
        
        },
        methods:{
            login(){

                this.$refs["ListForm"].validate((valid) => {
                    if(valid){
                        let { userName = "" , passWord = "" } = this.ListForm;
                        if(userName == "admin" && window.btoa(passWord) == CORE_CONFIG.DEFAULT_PWD){
                            setToken();
                            this.$router.push("/");
                        }else{
                            this.$message.error("账号密码输入错误");
                        }
                    }
                })

            }
            
        },
        mounted(){


        }

    }

</script>


<style lang="less" scoped>

    .login{

        background-image: url(@/assets/image/login-bg.png);
        background-size: cover;
        .login-panel{
            width: 400px;
            position: absolute;
            right: 0;
            background-color: #fff;
            height: 100%;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
            padding: 32px;
            padding-top: 120px;
            .title{
                text-align: center;
                font-weight: bold;
                font-size: 28px;
                margin-bottom: 20px;
            }
            .login-form{
                .login-button{
                    width: 100%;
                    /deep/.el-button{
                        width: 100%;
                    }
                }
            }
        }
    }

</style>