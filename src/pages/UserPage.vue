<template>
  <template v-if="user">
    <van-cell title="当前用户" :value="user?.username"/>
    <van-cell title="修改信息" is-link to="/user/update"/>
    <van-cell title="我创建的队伍" is-link to="/user/team/create"/>
    <van-cell title="我加入的队伍" is-link to="/user/team/join"/>
  </template>
  <van-button type="danger" block @click="logout" style="width: 80%;margin-left: 10%;margin-top: 90%">退出登录
  </van-button>
</template>

<script setup lang="ts">
import {useRouter} from "vue-router";
import {onMounted, ref} from "vue";
import {getCurrentUser} from "../services/user";
import myAxios from "../plugins/myAxios";
import {Toast} from "vant";
import {getCurrentUserState, setCurrentUserState} from "../states/user";
import {currentID, setcurrentID} from "../states/currentID";


const user = ref();

const router = useRouter();

onMounted(async () => {
  user.value = await getCurrentUser();
})

const logout = async () => {
  const res = await myAxios.post('/user/logout?id='+currentID.value)
  console.log(res.data, '用户注销');
  console.log(res.code, '退出码');
  if (res.code === 0) {
    Toast.success('注销成功！');
    setCurrentUserState(null as any);
    setcurrentID(0);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentID');
    router.push({
      path: '/user/login'
    });
  } else {
    Toast.fail('注销失败！');
  }
}
</script>

<style scoped>

</style>
