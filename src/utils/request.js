import axios from 'axios'
import Qs from 'qs'
import {Message, Loading, MessageBox} from 'element-ui'
import { getToken , removeToken } from "@/utils/auth.js"
import { getDateType } from "@/utils/common";
import { logout } from "@/utils/base";
import router from '@/router';

const statusCode = {   /// 状态码
    200: '服务器成功返回请求数据',
    201: '新建或修改数据成功',
    202: '一个请求已经进入后台排队(异步任务)',
    204: '删除数据成功',
    206: '局部内容已经成功返回',
    400: '发出信息有误',
    401: '用户没有权限(令牌、用户名、密码错误)',
    403: '用户得到授权，但是访问是被禁止的',
    404: '访问资源不存在',
    406: '请求格式不可得',
    410: '请求资源被永久删除，且不会被看到',
    415: '请求资源不支持的媒体类型',
    500: '服务器发生错误',
    502: '网关错误',
    503: '服务不可用，服务器暂时过载或维护',
    504: '网关超时',
    505: 'HTTP版本不受支持'
}


const service = axios.create({
    baseURL: CORE_CONFIG.BASE_API,// api的base_url
    headers: {'Content-Type': 'application/json;charset=UTF-8'},
    timeout: 5 * 60 * 1000// request timeout
})


const instance = new Object();

service.interceptors.request.use(config => {
    
    config.headers["auth-token"] = getToken();
    config.headers["access-token"] = getToken();

    return config
})


service.interceptors.response.use(response => {
    
    let { status } = response;
    
    // if(status === 401){
    //     logout();
    //     removeToken();
    // }


    let result = {};

    if (getDateType(response.data) === "Blob") {
        result = {data: response.data}
    } else if (getDateType(response.data) === "String") {
        result = {data: response.data}
    } else {
        result = {...response.data}
    }


    return Promise.resolve({...result, response});

}, error => {
    // if (error?.response?.status === 401) {
    //     logout();
    //     removeToken();
    //     router.push({path: "/404"})
    // }

    const detail = error?.response?.data?.detail;
    const message = Array.isArray(detail)
        ? detail.map(item => item.msg).filter(Boolean).join("；")
        : detail;

    Message.error(message || statusCode[error?.response?.status] || "接口请求失败");
    return Promise.reject(error);

})


instance.post = (url, data, config) => {

    return service.post(url, {
        ...data
    }, {...config})

}

instance.postJson = (url, params, config) => {

    return service.post(url, {}, {
        params, ...config
    })

}


instance.postFormData = (url, data, config, formData = new FormData()) => {
    for (const key in data) {
        formData.append(key, data[key] ?? "")
    }
    return service.post(url, formData, {
            headers: {'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'},
            ...config
        }
    )
}


instance.postBlob = (url, data, config , filename="下载文件.csv") => {

    return new Promise((resolve,reject) => {
        service.post(url,{ ...data } , { ...config  , responseType: 'blob'}).then(res => {

            // 创建下载链接
            const href = URL.createObjectURL(res?.response?.data);
            
            // 创建a标签并触发点击
            const link = document.createElement('a');
            link.href = href;
            link.setAttribute('download', filename); // 设置下载文件名
            document.body.appendChild(link);
            link.click();
            
            // 清理
            document.body.removeChild(link);
            URL.revokeObjectURL(href);

            resolve(res);
        }).catch(err => {
            reject(err)
        })
    })

}


instance.get = (url, data) => {
    return service.get(url, {params: data})
}

instance.getUrlParams = (params) => {
    return Object.keys(params).map(item =>
        getDateType(params[item]) == "Array" ?
            params[item].map(v => `${item}=${v}`).join("&") : `${item}=${params[item]}`
    ).join("&")
}


export default instance;
