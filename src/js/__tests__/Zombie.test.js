import Zombie from "../Zombie.js";

test("Zombie should have correct characteristics", () => {
  const hero = new Zombie("Alex");
  expect(hero.name).toBe("Alex");
  expect(hero.type).toBe("Zombie");
  expect(hero.health).toBe(100);
  expect(hero.level).toBe(1);
  expect(hero.attack).toBe(40);
  expect(hero.defence).toBe(10);
});
