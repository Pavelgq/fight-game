import { Scene } from "phaser";
import { getDeckLayout } from "../../layouts/DeckLayout";
import { Point } from "../../model/Point";
import { DeckScreen } from "../../screens/DeckScreen/DeckScreen";
import { GameSession } from "../../session/GameSession";
import { Button } from "../../views/Button/Button";
import { buildDeckState } from "./deckState";

export class DeckScene extends Scene {
  constructor() {
    super("DeckScene");
  }

  create() {
    const layout = getDeckLayout();
    const state = buildDeckState(GameSession.get().getPlayerProfile());
    new DeckScreen(this).mount(layout, state);

    const { back } = layout;
    const button = new Button(this, new Point(back.x, back.y), "Назад", back);
    button.on("pointerup", () => this.scene.start("RoomScene"));
  }
}
