import Character from '../Character.js';

test('levelUp should increase level, attack, defence and reset health', () => {
    const character = new Character('Alex', 'Bowman');

    character.attack = 25;
    character.defence = 25;
    character.health = 50;

    character.levelUp();

    expect(character.level).toBe(2);
    expect(character.attack).toBe(30);
    expect(character.defence).toBe(30);
    expect(character.health).toBe(100);
});

test('levelUp should throw an error if health is 0', () => {
    const character = new Character('Alex', 'Bowman');
    character.health = 0;
    expect(() => {
        character.levelUp();
    }).toThrow();
});

test('damage should decrease health according to formula', () => {
    const character = new Character('Alex', 'Bowman');

    character.defence = 25;
    character.health = 100;

    character.damage(50);

    expect(character.health).toBe(62.5);
});

test('damage should not reduce health below zero', () => {
    const character = new Character('Alex', 'Bowman');

    character.defence = 25;
    character.health = 10;

    character.damage(100);

    expect(character.health).toBe(0);
});