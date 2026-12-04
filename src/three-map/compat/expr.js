/**
 * Mapbox 风格样式表达式求值器（子集）。
 *
 * 支持：get / feature-state / zoom / heatmap-density / id /
 *       == >= <= > < / boolean / to-number / case / match / interpolate
 * 颜色值（'#RRGGBB' / 'rgba(...)')由调用方解析。
 */

export function evalExpr(expr, ctx = {}) {
  if (!Array.isArray(expr)) return expr;
  const [op, ...args] = expr;

  switch (op) {
    case "get":
      return ctx.feature?.properties?.[args[0]];
    case "feature-state":
      return ctx.state?.[args[0]];
    case "zoom":
      return ctx.zoom ?? 15.5;
    case "heatmap-density":
      return ctx.density ?? 0.5;
    case "id":
      return ctx.feature?.id;
    case "boolean": {
      const v = evalExpr(args[0], ctx);
      return typeof v === "boolean" ? v : evalExpr(args[1] ?? false, ctx);
    }
    case "to-number": {
      const v = Number(evalExpr(args[0], ctx));
      return Number.isFinite(v) ? v : evalExpr(args[1] ?? 0, ctx);
    }
    case "==": return evalExpr(args[0], ctx) == evalExpr(args[1], ctx); // eslint-disable-line eqeqeq
    case "!=": return evalExpr(args[0], ctx) != evalExpr(args[1], ctx); // eslint-disable-line eqeqeq
    case ">=": return evalExpr(args[0], ctx) >= evalExpr(args[1], ctx);
    case "<=": return evalExpr(args[0], ctx) <= evalExpr(args[1], ctx);
    case ">": return evalExpr(args[0], ctx) > evalExpr(args[1], ctx);
    case "<": return evalExpr(args[0], ctx) < evalExpr(args[1], ctx);
    case "/": {
      const d = Number(evalExpr(args[1], ctx));
      return Number(evalExpr(args[0], ctx)) / (d === 0 ? 1 : d);
    }
    case "*": return Number(evalExpr(args[0], ctx)) * Number(evalExpr(args[1], ctx));
    case "+": return Number(evalExpr(args[0], ctx)) + Number(evalExpr(args[1], ctx));
    case "-": return Number(evalExpr(args[0], ctx)) - Number(evalExpr(args[1], ctx));
    case "step": {
      // ['step', input, base, stop1, val1, stop2, val2, ...]
      const input = evalExpr(args[0], ctx);
      let val = evalExpr(args[1], ctx);
      for (let i = 2; i + 1 < args.length; i += 2) {
        if (input >= evalExpr(args[i], ctx)) {
          val = evalExpr(args[i + 1], ctx);
        }
      }
      return val;
    }
    case "case": {
      for (let i = 0; i < args.length - 1; i += 2) {
        if (evalExpr(args[i], ctx)) return evalExpr(args[i + 1], ctx);
      }
      return evalExpr(args[args.length - 1], ctx);
    }
    case "match": {
      const input = evalExpr(args[0], ctx);
      for (let i = 1; i < args.length - 1; i += 2) {
        if (Array.isArray(args[i]) ? args[i].includes(input) : args[i] === input) {
          return evalExpr(args[i + 1], ctx);
        }
      }
      return evalExpr(args[args.length - 1], ctx);
    }
    case "interpolate": {
      // ['interpolate', ['linear'], input, stop1, val1, stop2, val2, ...]
      const input = evalExpr(args[2], ctx);
      const stops = [];
      for (let i = 3; i < args.length - 1; i += 2) stops.push([args[i], args[i + 1]]);
      if (input <= stops[0][0]) return stops[0][1];
      for (let i = 1; i < stops.length; i++) {
        if (input <= stops[i][0]) {
          const [s0, v0] = stops[i - 1];
          const [s1, v1] = stops[i];
          const k = (input - s0) / (s1 - s0);
          if (typeof v0 === "number" && typeof v1 === "number") return v0 + (v1 - v0) * k;
          return k >= 0.5 ? v1 : v0;
        }
      }
      return stops[stops.length - 1][1];
    }
    default:
      return expr;
  }
}

/** 颜色表达式/字符串 → THREE 兼容的 css 颜色 */
import * as THREE from "three";
export function evalColor(expr, ctx) {
  const v = evalExpr(expr, ctx);
  if (typeof v === "string") return v;
  if (Array.isArray(v) && v.length >= 3) {
    return `rgb(${Math.round(v[0])},${Math.round(v[1])},${Math.round(v[2])})`;
  }
  return "#FFFFFF";
}

export function colorToHexInt(css) {
  return new THREE.Color(css).getHex();
}
