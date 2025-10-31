import { createRouter, createWebHashHistory } from 'vue-router'
import index from '../views'
import home from '../views/pages/home.vue'
import login from '../views/pages/login.vue'
import yonghuList from '@/views/pages/yonghu/list'
import yonghuDetail from '@/views/pages/yonghu/formModel'
import yonghuAdd from '@/views/pages/yonghu/formAdd'
import yonghuRegister from '@/views/pages/yonghu/register'
import yonghuCenter from '@/views/pages/yonghu/center'
import shangjiaList from '@/views/pages/shangjia/list'
import shangjiaDetail from '@/views/pages/shangjia/formModel'
import shangjiaAdd from '@/views/pages/shangjia/formAdd'
import newsList from '@/views/pages/news/list'
import chanpinfenleiList from '@/views/pages/chanpinfenlei/list'
import chanpinfenleiDetail from '@/views/pages/chanpinfenlei/formModel'
import chanpinfenleiAdd from '@/views/pages/chanpinfenlei/formAdd'
import nongchanpinxinxiList from '@/views/pages/nongchanpinxinxi/list'
import nongchanpinxinxiDetail from '@/views/pages/nongchanpinxinxi/formModel'
import nongchanpinxinxiAdd from '@/views/pages/nongchanpinxinxi/formAdd'
import cartList from '@/views/pages/shop_order/cart'
import addressList from '@/views/pages/shop_address/list'
import order_confirm from '@/views/pages/shop_order/confirm'
import ordersList from '@/views/pages/shop_order/list'

const routes = [{
		path: '/',
		redirect: '/index/home'
	},
	{
		path: '/index',
		component: index,
		children: [{
			path: 'home',
			component: home
		}
		, {
			path: 'yonghuList',
			component: yonghuList
		}, {
			path: 'yonghuDetail',
			component: yonghuDetail
		}, {
			path: 'yonghuAdd',
			component: yonghuAdd
		}
		, {
			path: 'yonghuCenter',
			component: yonghuCenter
		}
		, {
			path: 'shangjiaList',
			component: shangjiaList
		}, {
			path: 'shangjiaDetail',
			component: shangjiaDetail
		}, {
			path: 'shangjiaAdd',
			component: shangjiaAdd
		}
		, {
			path: 'newsList',
			component: newsList
		}
		, {
			path: 'chanpinfenleiList',
			component: chanpinfenleiList
		}, {
			path: 'chanpinfenleiDetail',
			component: chanpinfenleiDetail
		}, {
			path: 'chanpinfenleiAdd',
			component: chanpinfenleiAdd
		}
		, {
			path: 'nongchanpinxinxiList',
			component: nongchanpinxinxiList
		}, {
			path: 'nongchanpinxinxiDetail',
			component: nongchanpinxinxiDetail
		}, {
			path: 'nongchanpinxinxiAdd',
			component: nongchanpinxinxiAdd
		}
		, {
			path: 'cartList',
			component: cartList
		}
		, {
			path: 'addressList',
			component: addressList
		}
		, {
			path: 'order_confirm',
			component: order_confirm
		}
		, {
			path: 'ordersList',
			component: ordersList
		}
		]
	},
	{
		path: '/login',
		component: login
	}
	,{
		path: '/yonghuRegister',
		component: yonghuRegister
	}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})

export default router
