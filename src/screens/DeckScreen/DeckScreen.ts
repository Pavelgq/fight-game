import type { GameObjects, Scene } from "phaser";
import type { DeckLayout } from "../../layouts/DeckLayout";
import { applyTextResolution } from "../../ui/displayScale";
import { createIconButton } from "../../views/IconButton/IconButton";
import {
  abilityColors, drawPanel, FONT, FONT_DISPLAY, palette, textColors,
} from "../../views/theme";

export type DeckEntry = {
  name: string;
  type: keyof typeof abilityColors;
  speed: number;
  reach: string;
  effect: string;
  zones: boolean[][];
  zoneLabel: string;
};

export type DeckViewState = {
  fighter: string;
  entries: DeckEntry[];
};

const TYPE_LABEL = { attack: "Атака", defence: "Защита", dodge: "Уклон" };

export class DeckScreen {
  constructor(private readonly scene: Scene) {}

  mount(layout: DeckLayout, { fighter, entries }: DeckViewState) {
    const { background, title, subtitle, columns, rows, pager } = layout;
    const { x, y, width, height } = background;
    this.scene.add.image(x, y, "background");
    this.scene.add.rectangle(x, y, width, height, palette.panelDeep, 0.55);
    this.text(title.x, title.y, "Колода приёмов", title.fontSize, textColors.light, FONT_DISPLAY);
    const summary = this.text(subtitle.x, subtitle.y, fighter, subtitle.fontSize, textColors.accent);

    if (!entries.length) {
      this.text(x, y, "Нет экипированных приёмов", rows.bodySize);
      return;
    }

    const { name, speed, reach, effect, zones, fontSize } = columns;
    this.text(name, columns.y, "Приём", fontSize).setOrigin(0, 0.5);
    this.text(speed, columns.y, "Скорость", fontSize);
    this.text(reach, columns.y, "Дальность", fontSize);
    this.text(effect, columns.y, "Эффект", fontSize).setOrigin(0, 0.5);
    this.text(zones, columns.y, "Зоны", fontSize);

    const list = this.scene.add.container();
    const pages = Math.ceil(entries.length / rows.count);
    let page = 0;
    const showPage = (index: number) => {
      page = (index + pages) % pages;
      const position = pages > 1 ? `   ·   ${page + 1} / ${pages}` : "";
      summary.setText(`${fighter}   ·   Приёмов: ${entries.length}${position}`);
      list.removeAll(true);
      const start = page * rows.count;
      entries.slice(start, start + rows.count).forEach((entry, slot) => {
        this.drawRow(list, layout, rows.startY + slot * rows.step, entry);
      });
    };
    showPage(0);
    if (pages > 1) {
      createIconButton(this.scene, pager.prevX, pager.y, pager.size, "◀", () => showPage(page - 1));
      createIconButton(this.scene, pager.nextX, pager.y, pager.size, "▶", () => showPage(page + 1));
    }
  }

  private drawRow(
    list: GameObjects.Container,
    { rows, columns }: DeckLayout,
    y: number,
    entry: DeckEntry
  ) {
    const { name, speed, reach, effect, zones } = columns;
    const { bodySize, labelSize, top, bottom, cellStep, cellSize } = rows;
    const color = abilityColors[entry.type];
    const panel = drawPanel(this.scene, rows.x, y, rows.width, rows.height, {
      fill: palette.surface,
      alpha: 0.96,
      radius: rows.radius,
      lineWidth: 0,
    });
    panel.fillStyle(color).fillRect(
      rows.stripeX, y - rows.stripeHeight / 2, rows.stripeWidth, rows.stripeHeight
    );
    panel.fillStyle(palette.accent).fillCircle(speed, y, rows.speedRadius);
    entry.zones.forEach((row, r) => row.forEach((active, c) => {
      panel.fillStyle(active ? color : palette.rail);
      panel.fillRect(
        zones + (c - 1) * cellStep - cellSize / 2,
        y + (r - 1) * cellStep - cellSize / 2,
        cellSize, cellSize
      );
    }));

    list.add([
      panel,
      this.text(name, y + top, entry.name, rows.nameSize, textColors.light, FONT_DISPLAY).setOrigin(0, 0.5),
      this.text(name, y + bottom, TYPE_LABEL[entry.type], labelSize, textColors.muted).setOrigin(0, 0.5),
      this.text(speed, y, String(entry.speed), rows.nameSize, "#1a1200", FONT_DISPLAY),
      this.text(reach, y, entry.reach, bodySize),
      this.text(effect, y + top, entry.effect, bodySize).setOrigin(0, 0.5),
      this.text(effect, y + bottom, entry.zoneLabel, labelSize, textColors.muted).setOrigin(0, 0.5),
    ]);
  }

  private text(
    x: number,
    y: number,
    value: string,
    size: number,
    color: string = textColors.light,
    font = FONT
  ) {
    const label = this.scene.add
      .text(x, y, value, { font: `${size}px ${font}`, color })
      .setOrigin(0.5);
    applyTextResolution(label);
    return label;
  }
}
