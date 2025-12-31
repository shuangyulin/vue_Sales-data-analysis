export default {
	baseUrl: 'http://localhost:8080/django4iw8ov3h/',
	name: '/django4iw8ov3h',
	indexNav: [
// frontMenu com.jlwl.entity.Menu@2ddaca0e
		{
			name: '月季信息',
			url: '/index/yuejiinfo',
		},
		{
			name: '公告栏',
			url: '/index/news'
		},
	],
	cateList: [
		{
			name: '公告栏',
			refTable: 'newstype',
			refColumn: 'typename',
		},
	]
}
