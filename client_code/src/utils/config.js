const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '系统公告管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'系统公告',
							url:'/index/newsList'
						},
					]
				},
				{
					name: '农产品信息管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'农产品信息',
							url:'/index/nongchanpinxinxiList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "农产品系统"
        } 
    }
}
export default config
