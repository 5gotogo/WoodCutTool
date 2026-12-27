import { makerLinks } from './maker-links.js';
import { topicLinks } from './topic-links.js';
import { conversionRoutes } from './conversion-routes.js';

export const scenarios = ['none', 'bookshelf', 'garage-shelves', 'base-cabinet', 'plywood-strip-reservation', 'sheet-estimate'];
const devices = ['desktop', 'iphone', 'ipad', 'android', 'mobile-other'];
const placements = new Set([
  'hero', 'content', 'navigation', 'footer', 'app-hero', 'project-playbook',
  'home-hero', 'home-qr', 'home-calculator', 'home-bottom',
  ...['guide', 'example', 'template', 'troubleshooting', 'result'].flatMap(key => [key + '-cta', key + '-qr']),
  'calculator-result', 'calculator-result-qr',
]);
const outcomes = new Set(['complete', 'incomplete', 'estimate', 'no-fit']);
export function aggregateRecord(input, now = new Date()) {
  if (!conversionRoutes.has(input.path)) throw new Error('invalid-route');
  const candidate = input.details?.scenario;
  if (candidate !== undefined && !scenarios.includes(candidate)) throw new Error('invalid-scenario');
  const source = input.details?.placement || input.details?.source || '';
  let placement = placements.has(source) ? source : /result/.test(source) ? 'result' : 'other';
  if (input.event === 'calculator_complete' && outcomes.has(input.details?.result_class)) {
    placement = 'outcome|' + input.details.result_class;
  }
  if (input.event === 'maker_click' || input.event === 'app_store_outbound') {
    const d = input.details;
    const m = typeof d.cluster === 'string' && Object.hasOwn(makerLinks, d.cluster) && makerLinks[d.cluster];
    if (!m || d.source_route !== input.path || ![m.app,m.calculator,m.guide,...m.extra].includes(input.path) ||
        !['content','navigation','footer'].includes(d.placement)) throw Error('invalid-maker-source');
    if (input.event === 'maker_click') {
      if (!['app','guide','calculator'].includes(d.destination_type) || d.destination_route !== m[d.destination_type] ||
          d.destination_route === input.path) throw Error('invalid-maker-link');
      placement = [d.placement,d.destination_type,d.destination_route,d.cluster].join('|');
    } else {
      if (d.app !== d.cluster || d.destination_route !== undefined) throw Error('invalid-maker-app');
      placement = [d.placement,'store','',d.cluster].join('|');
    }
  }
  // Reuse the existing primary key. Only persist bounded, published actions.
  if (['topic_action_click', 'pillar_guide_click'].includes(input.event)) {
    const d = input.details;
    const key = [input.path, input.event, d.placement, d.destination_type, d.destination_route];
    if (d.source_route !== input.path || input.path !== `/learn/topics/${d.cluster}/` ||
        key.some(field => typeof field !== 'string' || field.includes('|')) ||
        !topicLinks.has(key.join('|'))) throw new Error('invalid-topic-link');
    placement = key.slice(2).join('|');
  }
  return {
    date: now.toISOString().slice(0, 10),
    route: input.path,
    scenario: candidate || 'none',
    event: input.event,
    device: devices.includes(input.device) ? input.device : 'unknown',
    placement,
  };
}

export async function incrementDaily(db, row) {
  const result = await db.prepare(`INSERT INTO conversion_daily
    (date, route, scenario, event, device, placement, count) VALUES (?, ?, ?, ?, ?, ?, 1)
    ON CONFLICT(date, route, scenario, event, device, placement)
    DO UPDATE SET count = count + 1`).bind(row.date, row.route, row.scenario, row.event, row.device, row.placement).run();
  if (result.success === false) throw new Error('aggregate-write-failed');
}

export function reportRange(url) {
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const valid = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
  if (!valid(from) || !valid(to) || to < from || (Date.parse(to) - Date.parse(from)) / 86400000 > 30) throw new Error('Use from/to UTC dates covering at most 31 days.');
  return [from, to];
}

export function reportRow(row) {
  if (!row.placement.includes('|')) return row;
  if (row.event === 'calculator_complete' && row.placement.startsWith('outcome|')) {
    return { ...row, placement: 'other', result_class: row.placement.split('|')[1] };
  }
  const [placement, destination_type, destination_route, maker] = row.placement.split('|');
  if (maker) return { ...row, placement, cluster: maker, destination_type, destination_route };
  return { ...row, placement, cluster: row.route.split('/')[3], destination_type, destination_route };
}

export function summarizeDaily(rows) {
  const groups = new Map();
  for (const row of rows) {
    // A scenario spans source and calculator pages; unassigned traffic stays page-specific.
    // An area estimate and its follow-up layout have different denominators.
    const route = ['none', 'sheet-estimate'].includes(row.scenario) ? row.route : 'all-scenario-routes';
    const key = JSON.stringify([row.date, row.scenario, route, row.device]);
    if (!groups.has(key)) groups.set(key, { date: row.date, scenario: row.scenario, route, device: row.device, events: {}, resultCtaImpressions: 0, resultAppClicks: 0 });
    const item = groups.get(key);
    if (row.destination_route) {
      item.actions ??= [];
      item.actions.push({ event: row.event, placement: row.placement, destination: row.destination_route, count: row.count });
    }
    item.events[row.event] = (item.events[row.event] || 0) + row.count;
    if (row.event === 'calculator_complete') {
      item.outcomes ??= {};
      const outcome = row.result_class || 'unclassified';
      item.outcomes[outcome] = (item.outcomes[outcome] || 0) + row.count;
    }
    if (row.event === 'cta_impression' || row.event === 'app_store_click') {
      item.placements ??= {};
      const slot = item.placements[row.placement] ??= { impressions: 0, clicks: 0 };
      const click = row.event === 'app_store_click';
      slot[click ? 'clicks' : 'impressions'] += row.count;
      if (row.placement.includes('result')) {
        item[click ? 'resultAppClicks' : 'resultCtaImpressions'] += row.count;
      }
    }
  }
  const ratio = (n, d) => d ? n / d : null;
  return [...groups.values()].map(item => {
    for (const slot of Object.values(item.placements || {})) {
      slot.clicksPerImpression = ratio(slot.clicks, slot.impressions);
    }
    const events = item.events;
    return {
      ...item,
      submitPerStart: ratio(events.calculator_submit || 0, events.calculator_start),
      completionPerSubmit: ratio(events.calculator_complete || 0, events.calculator_submit),
      completeLayoutPerSubmit: item.outcomes?.complete || item.outcomes?.incomplete
        ? ratio(item.outcomes.complete || 0, events.calculator_submit) : null,
      exportPerCompletion: ratio(events.cut_list_export || 0, events.calculator_complete),
      resultAppClickPerImpression: ratio(item.resultAppClicks, item.resultCtaImpressions),
    };
  });
}

export function dailyCsv(rows) {
  const keys = ['date', 'route', 'scenario', 'event', 'device', 'placement', 'count', 'cluster', 'destination_type', 'destination_route', 'result_class'];
  return [keys.join(','), ...rows.map(row => keys.map(key => `"${String(row[key] ?? "").replaceAll('"', '""')}"`).join(','))].join('\n') + '\n';
}
