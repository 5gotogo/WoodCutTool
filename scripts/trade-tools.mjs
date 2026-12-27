import { tools as panels } from "../assets/trade/panels.js";
import { tools as woodwork } from "../assets/trade/woodwork.js";
import { tools as interiors } from "../assets/trade/interiors.js";
import { tools as metal } from "../assets/trade/metal.js";
import { tools as airflow } from "../assets/trade/airflow.js";
import { tools as ceiling } from "../assets/trade/ceiling.js";
import { tools as textiles } from "../assets/trade/textiles.js";

const groups = [
  ["panels", "woodworking", "Panels & cabinet hardware", panels],
  ["woodwork", "woodworking", "Turning & curved work", woodwork],
  ["interiors", "construction", "Floors & wall coverings", interiors],
  ["metal", "construction", "HVAC & sheet metal", metal],
  ["airflow", "construction", "Duct sizing", airflow],
  ["ceiling", "construction", "Ceiling grids", ceiling],
  ["textiles", "textiles", "Sewing & knitting", textiles]
];
export const tradeTools = groups.flatMap(([family, section, category, tools]) =>
  tools.map(tool => ({ ...tool, family, section, category, route: "/" + tool.slug + "/" })));

export const tradeGroups = groups.map(([family, section, category]) => ({
  section, category, tools: tradeTools.filter(tool => tool.family === family)
}));
