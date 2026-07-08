import Bowman from "../Bowman.js";

test("Bowman should have correct characteristics", () => {
  const hero = new Bowman("Alex");
  expect(hero.name).toBe("Alex");
  expect(hero.type).toBe("Bowman");
  expect(hero.health).toBe(100);
  expect(hero.level).toBe(1);
  expect(hero.attack).toBe(25);
  expect(hero.defence).toBe(25);
});
