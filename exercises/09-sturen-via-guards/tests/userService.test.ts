import { beforeEach, describe, expect, it } from 'vitest';
import { addUser, resetUsers } from '../src/userService.js';

// EXERCISE: dit is de enige test, en hij dekt maar een fractie van het gedrag
// (findUser en calculateDiscount zijn ongetest). Een guard die testdekking of
// "test na elke wijziging" afdwingt, zou dit gat zichtbaar/blokkerend maken.

describe('addUser', () => {
  beforeEach(() => {
    resetUsers();
  });

  it('returns the added user', () => {
    const user = { id: 1, name: 'Ada', email: 'ada@example.com' };
    expect(addUser(user)).toEqual(user);
  });
});
