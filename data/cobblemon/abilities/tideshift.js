{
    onModifyPriority(priority, pokemon, target, move) {
      if (move?.type === "Water" && pokemon.hp === pokemon.maxhp) return priority + 1;
    },
    flags: {},
    name: "Tide Shift"
}