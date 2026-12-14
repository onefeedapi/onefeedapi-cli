import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
test('filter by name',()=>{
 const result=execFileSync(process.execPath,['cli.js','find','抖音'],{env:{ONEFEED_CATALOG_FILE:'test/catalog.json'}});
 assert.match(result.toString(),/douyin/);
});
