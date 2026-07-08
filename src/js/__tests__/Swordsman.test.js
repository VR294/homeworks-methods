import Swordsman from "../Swordsman.js";

test("Swordsman should have correct characteristics", () => {
  const hero = new Swordsman("Alex");
  expect(hero.name).toBe("Alex");
  expect(hero.type).toBe("Swordsman");
  expect(hero.health).toBe(100);
  expect(hero.level).toBe(1);
  expect(hero.attack).toBe(40);
  expect(hero.defence).toBe(10);
});
