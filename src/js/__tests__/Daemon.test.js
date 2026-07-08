import Daemon from "../Daemon.js";

test("Daemon should have correct characteristics", () => {
  const hero = new Daemon("Alex");
  expect(hero.name).toBe("Alex");
  expect(hero.type).toBe("Daemon");
  expect(hero.health).toBe(100);
  expect(hero.level).toBe(1);
  expect(hero.attack).toBe(10);
  expect(hero.defence).toBe(40);
});
