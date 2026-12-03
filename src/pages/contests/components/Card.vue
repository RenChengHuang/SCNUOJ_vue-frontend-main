<script setup>
defineProps({contest:{type:Object,required:true}})
</script>
<template><RouterLink class="oj-tile" :to="'/contest/'+contest.contestNum"><small>比赛 {{contest.contestNum}}</small>
<strong>{{contest.title}}</strong><span>开始 {{contest.startTime}}</span><span>结束 {{contest.endTime}}</span></RouterLink></template>