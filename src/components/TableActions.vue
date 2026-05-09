<template>
  <span>
    <el-button v-if="showView" type="text" size="small" @click="$emit('view')">查看</el-button>
    <el-button v-if="showEdit" type="text" size="small" @click="$emit('edit')">编辑</el-button>
    <el-button v-if="showDelete" type="text" size="small" style="color:#F56C6C" @click="$emit('delete')">删除</el-button>
    <slot></slot>
  </span>
</template>

<script>
export default {
  props: {
    showView: { type: Boolean, default: false },
    showEdit: { type: Boolean, default: true },
    showDelete: { type: Boolean, default: true }
  }
}
</script>
