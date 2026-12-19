# OneFeedAPI CLI

[onefeedapi on npm](https://www.npmjs.com/package/onefeedapi) · Find Xiaohongshu, Douyin and WeChat API parameters and prices from your terminal without an API key.

Explore capabilities without spending credits or setting an API key. Requires Node.js 20+. Run directly with npx:

```sh
npx -y onefeedapi find 抖音 星图
npx -y onefeedapi describe douyin.xingtu.creators.search
npx -y onefeedapi list
```

Set ONEFEED_CATALOG_FILE to a saved /v1/catalog JSON response to work offline.

中文：按关键词筛选接口，查看请求参数和费用上限。此工具只读取公开目录，不执行付费查询。

[Docs](https://onefeedapi.com/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli) · [中文文档](https://onefeedapi.com/zh/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli) · [Console](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli)

Contact: support@onefeedapi.com

Requests include the fixed X-Source label npm-cli for aggregate client statistics. No device identifier is generated. [Console](https://onefeedapi.com/console/?utm_source=github&utm_medium=package&utm_campaign=npm-cli)

**[从中文关键词定位 API](https://onefeedapi.com/docs/cli/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=field_note)**

查找「星图」后，按目标区分达人检索和作品分析。对照操作编号查看必填参数，再交给应用代码。

Copy the operation ID from find into describe before writing a request.
