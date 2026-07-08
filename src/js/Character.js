class Character {
    constructor(name, type) {
        const types = [
            'Bowman',
            'Swordsman',
            'Magician',
            'Undead',
            'Zombie',
            'Daemon'
        ];

        if (typeof name !== 'string' || name.length < 2 || name.length > 10) {
            throw new Error('Некорректное имя');
        }

        if (!types.includes(type)) {
            throw new Error('Invalid type');
        }

        this.name = name;
        this.type = type;
        this.health = 100;
        this.level = 1;
    }

    levelUp() {
        if (this.health === 0) {
            throw new Error('Нельзя повысить уровень умершего персонажа');
        }

        this.level += 1;
        this.attack *= 1.2;
        this.defence *= 1.2;
        this.health = 100;
    }

    damage(points) {
        this.health -= points * (1 - this.defence / 100);
        
        if (this.health < 0) {
            this.health = 0;
        }
    }
}
export default Character;