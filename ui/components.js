import "@shoelace-style/shoelace/dist/themes/light.css";
import "@shoelace-style/shoelace/dist/translations/zh-cn.js";
import "@shoelace-style/shoelace/dist/components/drawer/drawer.js";
import "@shoelace-style/shoelace/dist/components/dialog/dialog.js";
import "@shoelace-style/shoelace/dist/components/progress-ring/progress-ring.js";
import { animate } from "motion/mini";
import {
  createElement, Newspaper, BookOpenText, Network, MessagesSquare, Settings2,
  RefreshCw, CircleUserRound, Layers3, ChevronRight, ChevronLeft, SlidersHorizontal,
  Undo2, ArrowLeft, Keyboard, Download, Clock3, Ban, ChevronDown,
  ListFilter, ArrowUpRight, BookOpen
} from "lucide";

const symbols = { Newspaper, BookOpenText, Network, MessagesSquare, Settings2,
  RefreshCw, CircleUserRound, Layers3, ChevronRight, ChevronLeft, SlidersHorizontal,
  Undo2, ArrowLeft, Keyboard, Download, Clock3, Ban, ChevronDown,
  ListFilter, ArrowUpRight, BookOpen };
const icons = Object.fromEntries(Object.entries(symbols).map(([key, node]) => {
  const svg = createElement(node);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "glyph");
  return [key, svg.outerHTML];
}));
export function icon(name) { return icons[name]; }

document.querySelectorAll("[data-glyph]").forEach(el => {
  el.insertAdjacentHTML("afterbegin", icon(el.dataset.glyph));
});

const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const ease = [0.2, 0.75, 0.25, 1];
export function reveal(items) {
  if (!motion.matches) return;
  [...items].slice(0, 8).forEach((item, index) => {
    if (item.hidden) return;
    animate(item, {opacity: [0, 1], transform: ["translateY(12px)", "translateY(0)"]},
      { duration: .38, delay: index * .047, ease });
  });
}

// Measure visible rows before filtering, then animate only the rows that moved.
export function reflow(rows, apply) {
  if (!motion.matches) return apply();
  const before = new Map();
  for (const row of rows) {
    if (row.hidden) continue;
    const { top, bottom } = row.getBoundingClientRect();
    if (bottom >= 0) before.set(row, top);
    if (top > innerHeight) break;
  }
  apply();
  for (const [row, y] of before) {
    if (row.hidden) continue;
    const delta = y - row.getBoundingClientRect().top;
    if (Math.abs(delta) < 1) continue;
    animate(row, { transform: ["translateY(" + delta + "px)", "translateY(0)"] },
      {duration: .32, ease});
  }
}
export function mark(button) {
  if (!motion.matches || !button) return;
  animate(button, {transform:["scale(.95)", "scale(1.055)", "scale(1)"]}, {duration:.32, ease});
}

// The active background follows the tab across both rail orientations.
export function navigate(previous, next) {
  if (!motion.matches || !previous || previous === next) return;
  const a = previous.getBoundingClientRect(), b = next.getBoundingClientRect();
  next.animate([
    {transform: "translate(" + (a.left-b.left) + "px," + (a.top-b.top) + "px)"},
    {transform: "translate(0,0)"}
  ], {pseudoElement:"::before", duration:320, easing:"cubic-bezier(.23,.88,.32,1)"});
  next.animate([{ color:"#285542" }, { color:"#fff" }], {duration:240});
  reveal([document.querySelector(".topbar-title")]);
}

// A single short arc ties the action to its destination in the sticky summary.
export function collect(button, summary) {
  if (!motion.matches || !button) return;
  const a = button.getBoundingClientRect(), b = summary.getBoundingClientRect();
  if (a.y < 0 || a.bottom > b.top || b.top >= innerHeight) return;
  const tag = document.createElement("div");
  tag.className = "flight-mark " + button.dataset.action;
  tag.innerHTML = button.querySelector("svg").outerHTML;
  tag.style.left = a.x + a.width / 2 - 15 + "px";
  tag.style.top = a.y + "px";
  document.body.append(tag);
  const dx = b.left + b.width / 2 - a.x - a.width / 2;
  const dy = b.top - a.top;
  const frame = (x, y, scale, opacity) => ({
    transform: "translate(" + x + "px," + y + "px) scale(" + scale + ")", opacity
  });
  const flight = tag.animate([
    frame(0,0,.75,0), frame(dx*.12,-22,1,1), frame(dx*.63,dy*.28,.9,.9), frame(dx,dy,.3,0)
  ], {duration:480, easing:"cubic-bezier(.22,.56,.32,1)"});
  flight.onfinish = flight.oncancel = () => tag.remove();
}
