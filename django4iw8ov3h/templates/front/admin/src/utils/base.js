const base = {
    get() {
        return {
            url : "http://localhost:8080/django4iw8ov3h/",
            name: "django4iw8ov3h",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/front/dist/index.html'
        };
    },
    getProjectName(){
        return {
            projectName: "基于Python的淘宝月季销售数据可视化系统的设计与实现"
        } 
    }
}
export default base
