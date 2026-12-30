# 用命令行查询抖音星图达人搜索参数和价格 · Inspect Xingtu creator search pricing from the CLI

### Inspect RedNote search and WeChat transcription from a terminal

[OneFeedAPI CLI on npm](https://www.npmjs.com/package/onefeedapi) · Node 20+ · public catalog only. No key or balance needed.

```sh
npx onefeedapi find xiaohongshu notes
npx onefeedapi describe xiaohongshu.notes.search
npx onefeedapi describe wechat_channels.videos.transcript.get
```

The first command narrows the catalog. The second shows the search parameters. The last lets you distinguish a share URL from a job receipt before automating transcripts. Use the full pricing rules for duration-based jobs. For live exports, choose the [Node SDK](https://github.com/onefeedapi/onefeedapi-js) or [Python video tools](https://github.com/onefeedapi/onefeedapi-python/blob/main/exporters/RESEARCH.md).

OneFeedAPI 提供小红书笔记搜索、抖音热榜和微信公众号文章查询等多平台接口。可先查看[实时价格](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli)，再决定是否调用。请求失败不扣费。成功返回空列表可能计费，批量任务按成功子请求结算。

Search RedNote notes, check Douyin trends or retrieve WeChat articles across the supported platforms. Check [live prices](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli) before making a request. Failed requests are free. Successful empty pages can cost credits. Batch jobs charge only for successful components.

[中文教程](README.zh-CN.md) · [English guide](README.en.md)

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=readme_zh&capability=douyin.xingtu.creators.search) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=readme_zh) · [Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=readme_en&capability=douyin.xingtu.creators.search) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=readme_en)

在写采集脚本前运行 describe，核对接口路径、请求参数和最高费用。命令只查目录，返回的是接口说明。若要查看达人名单，需要另行授权查询。

Run describe before scripting a shortlist. Verify the path, request schema and maximum charge. The CLI reads the catalog. Getting creator records requires a separate authorized request.

| 中文接口文档 | API reference |
|---|---|
| [抖音星图达人搜索](https://onefeedapi.com/zh/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=reference_zh) | [Douyin Xingtu creator search](https://onefeedapi.com/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=reference_en) |

[onefeedapi on npm](https://www.npmjs.com/package/onefeedapi) · Find Xiaohongshu, Douyin and WeChat API parameters and prices from your terminal without an API key.

Explore capabilities without spending credits or setting an API key. Requires Node.js 20+. Run directly with npx:

```sh
npx -y onefeedapi find 抖音 星图
npx -y onefeedapi describe douyin.xingtu.creators.search
npx -y onefeedapi list
```

Set ONEFEED_CATALOG_FILE to a saved /v1/catalog JSON response to work offline.

中文：按关键词筛选接口，查看请求参数和费用上限。此工具只读取公开目录，不执行付费查询。

[Docs](https://onefeedapi.com/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli) · [中文文档](https://onefeedapi.com/zh/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli)

Contact: support@onefeedapi.com

Requests include the fixed X-Source label npm-cli for aggregate client statistics. No device identifier is generated. [Console](https://onefeedapi.com/console/?utm_source=github&utm_medium=package&utm_campaign=npm-cli)

**[从中文关键词定位 API](https://onefeedapi.com/docs/cli/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=field_note)**

查找「星图」后，按目标区分达人检索和作品分析。对照操作编号查看必填参数，再交给应用代码。

Copy the operation ID from find into describe before writing a request.

## [核对星图商单用词 · Check a creator brief](https://github.com/onefeedapi/skills/blob/main/xingtu-brief-vocabulary/SKILL.md)

把已保存的关键词交给助手。简报要找露营炉具，达人只提到帐篷和徒步时，标作场景相关，保留产品证据缺失的结论。

Give the agent a saved keyword list. For a camping stove brief, tents and hiking support the setting but leave the product match unverified.

```sh
npx skills add onefeedapi/skills --skill xingtu-brief-vocabulary
```
