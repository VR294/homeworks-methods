import Undead from "../Undead.js";

test("Undead should have correct characteristics", () => {
  const hero = new Undead("Alex");
  expect(hero.name).toBe("Alex");
  expect(hero.type).toBe("Undead");
  expect(hero.health).toBe(100);
  expect(hero.level).toBe(1);
  expect(hero.attack).toBe(25);
  expect(hero.defence).toBe(25);
});
