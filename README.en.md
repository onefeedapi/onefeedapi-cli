# Inspect Xingtu creator search pricing from the CLI

### Inspect RedNote search and WeChat transcription from a terminal

[OneFeedAPI CLI on npm](https://www.npmjs.com/package/onefeedapi) · Node 20+ · public catalog only. No key or balance needed.

```sh
npx onefeedapi find xiaohongshu notes
npx onefeedapi describe xiaohongshu.notes.search
npx onefeedapi describe wechat_channels.videos.transcript.get
```

The first command narrows the catalog. The second shows the search parameters. The last lets you distinguish a share URL from a job receipt before automating transcripts. Use the full pricing rules for duration-based jobs. For live exports, choose the [Node SDK](https://github.com/onefeedapi/onefeedapi-js) or [Python video tools](https://github.com/onefeedapi/onefeedapi-python/blob/main/exporters/RESEARCH.md).

[简体中文](README.zh-CN.md) · [OneFeedAPI](README.md)

Run describe before scripting a shortlist. Verify the path, request schema and maximum charge. The CLI reads the catalog. Getting creator records requires a separate authorized request.

## Try the example and check the result

Run from the repository root.
```sh
node --test test/cli.test.js
```

```sh
node cli.js describe douyin.xingtu.creators.search
```

Catalog excerpt for identifying the operation. Read the current quote before running it.
```json
{
  "id": "douyin.xingtu.creators.search",
  "path": "/v1/douyin/xingtu/creators/search",
  "method": "GET"
}
```

## Endpoint reference

- [Douyin Xingtu creator search](https://onefeedapi.com/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=reference_en)

Use only public data you are authorized to process. Sample records are fictional. Live calls may incur charges. Review the price and set a budget before requesting another page.

[Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=guide_en&capability=douyin.xingtu.creators.search) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-cli&utm_content=guide_en)

## [Check a creator brief](https://github.com/onefeedapi/skills/blob/main/xingtu-brief-vocabulary/SKILL.md)

Give the agent a saved keyword list. For a camping stove brief, tents and hiking support the setting but leave the product match unverified.

```sh
npx skills add onefeedapi/skills --skill xingtu-brief-vocabulary
```
