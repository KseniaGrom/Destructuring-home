import extractSpecialAttacks from '../SpecialAttak.js';

test('Из примера задания', () => {
  const character = {
    name: 'Лучник',
    special: [
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон'
      }, 
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...'
      }
    ]	
  };

  expect(extractSpecialAttacks(character)).toEqual([
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://...',
      description: 'Двойной выстрел наносит двойной урон'
    },
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://...',
      description: 'Описание недоступно'
    }
  ]);
});

test('Атака без описания', () => {
  const character = {
    special: [{
      id: 1,
      name: 'Удар',
      icon: 'http://...'
    }]
  };

  expect(extractSpecialAttacks(character)[0].description).toBe('Описание недоступно');
});

test('Атака с описанием', () => {
  const character = {
    special: [{
      id: 1,
      name: 'Удар',
      icon: 'http://...',
      description: 'Наносит урон'
    }]
  };

  expect(extractSpecialAttacks(character)[0].description).toBe('Наносит урон');
});

test('Нет поля special', () => {
  expect(extractSpecialAttacks({})).toEqual([]);
});