import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { topicLinks } from '../functions/lib/topic-links.js';
import { onRequest as collect } from '../functions/api/conversion-event.js';
import { onRequest as report } from '../functions/api/conversion-report.js';
import { openConversionDb } from './local-conversion-db.mjs';

const env = { CONVERSION_DB: openConversionDb(), CONVERSION_REPORT_TOKEN: 'test-only' };
const origin = 'https://woodcuttool.com';
const send = (path, event, details) => collect({env, request: new Request(origin+'/api/conversion-event', {
  method: 'POST', body: JSON.stringify({path, event, device:'iphone', details}),
})});
const day = new Date().toISOString().slice(0, 10);
const query = (suffix = '') => report({env,request:new Request(origin+'/api/conversion-report?from='+day+'&to='+day+suffix,
  {headers:{Authorization:'Bearer test-only'}})});
for (const item of topicLinks) {
  const [path,event,placement,destination_type,destination_route] = item.split('|');
  const html = readFileSync(new URL('..'+path+'index.html',import.meta.url),'utf8');
  const details = {cluster:path.split('/')[3],source_route:path,placement,destination_type,destination_route};
  assert([...html.matchAll(/<a\b[^>]*>/g)].some(([tag]) => tag.includes('data-conversion-event="'+event+'"') &&
    Object.entries(details).every(([key,value])=>tag.includes('data-conversion-'+key.replaceAll('_','-')+'="'+value+'"'))),item);
  assert.equal((await send(path,event,details)).status,204);
  assert.equal((await send(path,event,{...details,destination_route:'/unregistered/'})).status,400);
}
const {rows,summary} = await (await query()).json();
assert.equal(rows.length,topicLinks.size);
assert.equal(rows.filter(row => row.event === 'topic_action_click').length,48);
assert.equal(summary.length,12);
assert(summary.every(item => item.actions.length===5 && item.events.topic_action_click===4));
assert(rows.every(r=>r.count===1 && topicLinks.has([r.route,r.event,r.placement,r.destination_type,r.destination_route].join('|'))));
assert.match(await (await query('&format=csv')).text(),/destination_type,destination_route/);
env.CONVERSION_DB.close();
console.log('Verified 48 topic actions and 12 pillar links through collector, daily counters, JSON and CSV.');
