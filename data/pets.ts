import type { Pet } from '@objects/pet';

/**
 * Sequential id generator so every generated pet is unique within a run.
 * A counter is used (instead of Date.now/Math.random) to keep tests deterministic.
 */
let idCounter = 0;

/**
 * @example
 * const pet = createPet();                          // fully generated
 * const cat = createPet({ name: 'Whiskers' });      // only override what you need
 */
export function createPet(overrides: Partial<Pet> = {}): Pet {
  idCounter += 1;
  return {
    id: idCounter,
    category: { id: idCounter, name: 'dogs' },
    name: `test_pet_${idCounter}`,
    photoUrls: ['https://example.com/pet.jpg'],
    tags: [{ id: idCounter, name: 'e2e' }],
    status: 'available',
    ...overrides,
  };
}

export function createPets(count: number, overrides: Partial<Pet> = {}): Pet[] {
  return Array.from({ length: count }, () => createPet(overrides));
}

export const validPets: Pet[] = [
  createPet({ name: 'Fido', status: 'available' }),
  createPet({ name: 'Whiskers', status: 'pending' }),
  createPet({ name: 'Rex', status: 'sold' }),
  createPet({ name: 'Rex puffin', status: 'sold' , tags: [{ id: 1, name: 'tag1' }, { id: 2, name: 'tag2' }] }),
];