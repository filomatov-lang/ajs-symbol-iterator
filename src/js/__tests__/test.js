import Team from '../app.js';

describe('class Team', () => {
  test('итератор выдаёт персонажей по порядку и корректно завершается', () => {
    const bowman = { name: 'Лучник', type: 'Bowman' };
    const zombie = { name: 'Sergei', type: 'Zombie' };

    const team = new Team(bowman, zombie);
    const iterator = team[Symbol.iterator]();

    const results = [iterator.next(), iterator.next(), iterator.next()];

    expect(results).toEqual([
      { done: false, value: bowman },
      { done: false, value: zombie },
      { done: true, value: undefined },
    ]);
  });
});
