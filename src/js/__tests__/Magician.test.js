import Magician from "../Magician.js";

test("Magician should have correct characteristics", () => {
  const hero = new Magician("Alex");
  expect(hero.name).toBe("Alex");
  expect(hero.type).toBe("Magician");
  expect(hero.health).toBe(100);
  expect(hero.level).toBe(1);
  expect(hero.attack).toBe(10);
  expect(hero.defence).toBe(40);
});
