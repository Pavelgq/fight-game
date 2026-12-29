import { CANVAS, cx, cy, menuButton, type, u, x, y } from "../ui/designSystem";

export function getDeckLayout() {
  return {
    background: { x: cx, y: cy, ...CANVAS },
    title: { x: cx, y: y(50), fontSize: type("h1") },
    subtitle: { x: cx, y: y(102), fontSize: type("body") },
    columns: {
      y: y(148),
      name: x(166),
      speed: x(464),
      reach: x(654),
      effect: x(818),
      zones: x(1096),
      fontSize: type("label"),
    },
    rows: {
      count: 5,
      x: cx,
      startY: y(204),
      step: y(82),
      width: u(1032),
      height: u(72),
      radius: u(10),
      stripeX: x(142),
      stripeWidth: u(5),
      stripeHeight: u(44),
      nameSize: u(24),
      speedRadius: u(20),
      bodySize: type("body"),
      labelSize: type("label"),
      top: y(-12),
      bottom: y(15),
      cellSize: u(12),
      cellStep: u(15),
    },
    pager: { prevX: x(340), nextX: x(940), y: y(650), size: type("h2") },
    back: { x: cx, y: y(650), ...menuButton },
  };
}

export type DeckLayout = ReturnType<typeof getDeckLayout>;
