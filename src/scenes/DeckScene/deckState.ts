import { ROW_LABELS } from "../../model/Battle/zones";
import { Ability, AttackAbility } from "../../model/Player/Ability";
import { abilityRegistry } from "../../model/Player/abilities/AbilityRegistry";
import type { FighterProfile } from "../../model/Player/FighterProfile";
import type { DeckEntry, DeckViewState } from "../../screens/DeckScreen/DeckScreen";

const REACH = ["0 · свой столбец", "1 · до соседнего", "2 · любой столбец"];

function describeAbility(ability: Ability): DeckEntry {
  const zones = ability.availableSector.map((row, r) =>
    row.map((available, c) => ability.guard?.(r, c) ?? available)
  );
  const zoneNames = ROW_LABELS.filter((_, row) => zones[row].some(Boolean));
  const entry = {
    name: ability.name,
    type: ability.type,
    speed: ability.speed,
    zones,
    zoneLabel: zoneNames.join(" · "),
  };

  if (ability instanceof AttackAbility) {
    return {
      ...entry,
      reach: REACH[ability.reach] ?? String(ability.reach),
      effect: `Базовый урон: ${ability.baseDamage}`,
    };
  }

  return {
    ...entry,
    reach: "—",
    effect: ability.block !== undefined
      ? `Урон −${Math.round((1 - ability.block) * 100)}%`
      : "Уклонение",
  };
}

export function buildDeckState(profile?: FighterProfile): DeckViewState {
  const ids = profile?.abilityIds.filter(abilityRegistry.has) ?? [];
  return {
    fighter: profile?.name ?? "Безымянный боец",
    entries: abilityRegistry.getMany(ids).map(describeAbility),
  };
}
