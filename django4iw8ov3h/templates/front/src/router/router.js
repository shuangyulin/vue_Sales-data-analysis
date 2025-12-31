import VueRouter from 'vue-router'
//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Storeup from '../pages/storeup/list'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import payList from '../pages/pay'

import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import yuejiinfoList from '../pages/yuejiinfo/list'
import yuejiinfoDetail from '../pages/yuejiinfo/detail'
import yuejiinfoAdd from '../pages/yuejiinfo/add'
import yuejiinfoforecast1List from '../pages/yuejiinfoforecast1/list'
import yuejiinfoforecast1Detail from '../pages/yuejiinfoforecast1/detail'
import yuejiinfoforecast1Add from '../pages/yuejiinfoforecast1/add'
import yuejiinfoforecast2List from '../pages/yuejiinfoforecast2/list'
import yuejiinfoforecast2Detail from '../pages/yuejiinfoforecast2/detail'
import yuejiinfoforecast2Add from '../pages/yuejiinfoforecast2/add'
import yuejiinfoforecast3List from '../pages/yuejiinfoforecast3/list'
import yuejiinfoforecast3Detail from '../pages/yuejiinfoforecast3/detail'
import yuejiinfoforecast3Add from '../pages/yuejiinfoforecast3/add'
import newstypeList from '../pages/newstype/list'
import newstypeDetail from '../pages/newstype/detail'
import newstypeAdd from '../pages/newstype/add'
import aboutusList from '../pages/aboutus/list'
import aboutusDetail from '../pages/aboutus/detail'
import aboutusAdd from '../pages/aboutus/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'storeup',
					component: Storeup
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'yonghu',
					component: yonghuList
				},
				{
					path: 'yonghuDetail',
					component: yonghuDetail
				},
				{
					path: 'yonghuAdd',
					component: yonghuAdd
				},
				{
					path: 'yuejiinfo',
					component: yuejiinfoList
				},
				{
					path: 'yuejiinfoDetail',
					component: yuejiinfoDetail
				},
				{
					path: 'yuejiinfoAdd',
					component: yuejiinfoAdd
				},
				{
					path: 'yuejiinfoforecast1',
					component: yuejiinfoforecast1List
				},
				{
					path: 'yuejiinfoforecast1Detail',
					component: yuejiinfoforecast1Detail
				},
				{
					path: 'yuejiinfoforecast1Add',
					component: yuejiinfoforecast1Add
				},
				{
					path: 'yuejiinfoforecast2',
					component: yuejiinfoforecast2List
				},
				{
					path: 'yuejiinfoforecast2Detail',
					component: yuejiinfoforecast2Detail
				},
				{
					path: 'yuejiinfoforecast2Add',
					component: yuejiinfoforecast2Add
				},
				{
					path: 'yuejiinfoforecast3',
					component: yuejiinfoforecast3List
				},
				{
					path: 'yuejiinfoforecast3Detail',
					component: yuejiinfoforecast3Detail
				},
				{
					path: 'yuejiinfoforecast3Add',
					component: yuejiinfoforecast3Add
				},
				{
					path: 'newstype',
					component: newstypeList
				},
				{
					path: 'newstypeDetail',
					component: newstypeDetail
				},
				{
					path: 'newstypeAdd',
					component: newstypeAdd
				},
				{
					path: 'aboutus',
					component: aboutusList
				},
				{
					path: 'aboutusDetail',
					component: aboutusDetail
				},
				{
					path: 'aboutusAdd',
					component: aboutusAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
