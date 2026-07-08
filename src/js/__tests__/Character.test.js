import Character from '../Character.js';

test('Should throw an error if the name is less than 2 characters', () => {
    expect(() => {
        new Character('A', 'Bowman');
    }).toThrow();
});

test('If the name contains more than 10 characters, an error message should appear', () => {
    expect(() => {
        new Character('MagicianDinosaur', 'Bowman');
    }).toThrow();
});

test('If the name is not a string, an error message should appear', () => {
    expect(() => {
        new Character(12345, 'Bowman');
    }).toThrow();
});

test('You must create a character with the correct name and type', () => {
    const character = new Character('Alex', 'Bowman');
    expect(character.name).toBe('Alex');
    expect(character.type).toBe('Bowman');
});

test('If the type is incorrect, an error message should appear', () => {
    expect(() => {
        new Character('Alex', 'Dragon');
    }).toThrow();
});

test('It should automatically set health and level', () => {
    const character = new Character('Alex', 'Bowman');
    expect(character.health).toBe(100);
    expect(character.level).toBe(1);
});
