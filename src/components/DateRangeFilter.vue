<template>
  <div style="display: inline-block; margin: 0 20px">
    <span style="color: #606266; font-size: 14px; font-weight: 400; line-height: 36px; margin-right: 4px">{{ label }}</span>
    <el-date-picker
      v-model="parent.params[start_para]"
      @change="on_change"
      :type="type"
      :size="size"
      :style="{width: this.width_map[this.type]+'px'}"
      placeholder="开始日期">
    </el-date-picker>
    -
    <el-date-picker
      v-model="parent.params[end_para]"
      @change="on_change"
      :type="type"
      :size="size"
      :style="{width: this.width_map[this.type]+'px'}"
      placeholder="结束日期">
    </el-date-picker>
    <el-button-group style="margin-left:8px">
      <el-button size="mini" @click="setQuickRange('today')">今天</el-button>
      <el-button size="mini" @click="setQuickRange('week')">本周</el-button>
      <el-button size="mini" @click="setQuickRange('month')">本月</el-button>
      <el-button size="mini" @click="setQuickRange('year')">本年</el-button>
    </el-button-group>
  </div>

</template>

<script>
  import moment from "moment"
  export default {
    props: {
      parent: {
        required: true
      },
      label: {
        default: "日期筛选"
      },
      start_para: {
        required: true
      },
      end_para: {
        required: true
      },
      size: {
        default: "medium"
      },
      type: {
        default: "date"
      }
    },
    data(){
      return {
        width_map: {
          "year": 90,
          "month": 120,
          "date": 144,
          "datetime": 220
        }
      }
    },
    methods: {
      setQuickRange(range){
        var now = new Date()
        var start, end
        switch(range){
          case 'today':
            start = moment(now).startOf('day').toDate()
            end = moment(now).endOf('day').toDate()
            break
          case 'week':
            start = moment(now).startOf('week').toDate()
            end = moment(now).endOf('week').toDate()
            break
          case 'month':
            start = moment(now).startOf('month').toDate()
            end = moment(now).endOf('month').toDate()
            break
          case 'year':
            start = moment(now).startOf('year').toDate()
            end = moment(now).endOf('year').toDate()
            break
        }
        this.parent.params[this.start_para] = start
        this.parent.params[this.end_para] = end
        this.parent.get_data(true)
      },
      on_change(){
        const map = {
          date: "day",
          month: "month",
          year: "year"
        }
        if(this.type=="datetime"){
          this.parent.get_data(true);
          return
        }
        if(this.parent.params[this.start_para]){
          this.parent.params[this.start_para] = moment(this.parent.params[this.start_para]).startOf(map[this.type]).toDate()
        }
        if(this.parent.params[this.end_para]){
          this.parent.params[this.end_para] = moment(this.parent.params[this.end_para]).endOf(map[this.type]).toDate()
        }
        this.parent.get_data(true)
      }
    }
  }
</script>

<style scoped>

</style>
