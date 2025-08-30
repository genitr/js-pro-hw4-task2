import { sortCharactersByHealth } from '../character'

test(
  'Testing sorts characters by health with function sortCharactersByHealth', 
  () => {
    const charactersArray = [
      {name: 'мечник', health: 10},
      {name: 'маг', health: 100},
      {name: 'лучник', health: 80},
    ];

    const result = sortCharactersByHealth(charactersArray);
    
    expect(result).toEqual([
      {name: 'маг', health: 100},
      {name: 'лучник', health: 80},
      {name: 'мечник', health: 10},
    ]);
  });

test(
  'Testing function sortCharactersByHealth to be throw "Expected an array"', 
  () => {
    const charactersNotArray = {
      1: {name: 'мечник', health: 10},
      2: {name: 'маг', health: 100},
      3: {name: 'лучник', health: 80},
    };
    expect(() => sortCharactersByHealth(charactersNotArray)).toThrow('Expected an array')
})
