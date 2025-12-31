# 数据容器文件

import scrapy

class SpiderItem(scrapy.Item):
    pass

class YuejiinfoItem(scrapy.Item):
    # 标题
    title = scrapy.Field()
    # 图片
    imgurl = scrapy.Field()
    # 价格
    jiage = scrapy.Field()
    # 城市
    procity = scrapy.Field()
    # 商家名称
    shopname = scrapy.Field()
    # 销售量
    salesnum = scrapy.Field()
    # 销售量描述
    salestext = scrapy.Field()
    # 商家账号
    nickname = scrapy.Field()
    # 促销
    cuxiao = scrapy.Field()
    # 详情地址
    detailurl = scrapy.Field()

