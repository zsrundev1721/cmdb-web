<template>
  <div style="text-align:center;padding:100px 0">
    <h1 style="font-size:80px;color:#409EFF;margin-bottom:10px">404</h1>
    <p style="font-size:18px;color:#999;margin-bottom:30px">抱歉，您访问的页面不存在</p>
    <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
  </div>
</template>

<script>
export default {
  name: 'NotFound'
}
</script>
