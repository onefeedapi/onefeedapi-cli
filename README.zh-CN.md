# 用命令行查询抖音星图达人搜索参数和价格

[English](README.en.md) · [OneFeedAPI](README.md)

在写采集脚本前运行 describe，核对接口路径、请求参数和最高费用。命令只查目录，返回的是接口说明。若要查看达人名单，需要另行授权查询。

## 示例与结果核对

在仓库根目录运行。
```sh
node --test test/cli.test.js
```

```sh
node cli.js describe douyin.xingtu.creators.search
```

用于核对操作的目录字段节选，价格请读取当前回执。
```json
{
  "id": "douyin.xingtu.creators.search",
  "path": "/v1/douyin/xingtu/creators/search",
  "method": "GET"
}
```

## 相关接口与参数

- [抖音星图达人搜索](https://onefeedapi.com/zh/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=reference_zh)

仅使用已授权的公开数据。样例中的记录是虚构的。实时请求可能计费，翻页前请查看单次费用并设置预算。

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=guide_zh&capability=douyin.xingtu.creators.search) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=guide_zh)

## [核对星图商单用词](https://github.com/onefeedapi/skills/blob/main/xingtu-brief-vocabulary/SKILL.md)

把已保存的关键词交给助手。简报要找露营炉具，达人只提到帐篷和徒步时，标作场景相关，保留产品证据缺失的结论。

```sh
npx skills add onefeedapi/skills --skill xingtu-brief-vocabulary
```
