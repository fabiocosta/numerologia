import assert from "node:assert/strict";
import { test } from "node:test";

import {
  CHALLENGE_COMPONENT_MASTER_NUMBERS,
  LIFE_CYCLE_MASTER_NUMBERS,
  LIFE_PATH_MASTER_NUMBERS,
  NAME_MASTER_NUMBERS,
  PINNACLE_MASTER_NUMBERS,
  reduceUntilPolicy,
} from "./reduction.ts";

test("each indicator passes its own master list into the reduction", () => {
  assert.deepEqual(NAME_MASTER_NUMBERS, [11, 22, 33]);
  assert.deepEqual(LIFE_PATH_MASTER_NUMBERS, [11, 22, 33]);
  assert.deepEqual(PINNACLE_MASTER_NUMBERS, [11, 22, 33]);
  assert.deepEqual(LIFE_CYCLE_MASTER_NUMBERS, [11, 22]);
  assert.deepEqual(CHALLENGE_COMPONENT_MASTER_NUMBERS, []);
  assert.equal(reduceUntilPolicy.length, 2);
  assert.notEqual(NAME_MASTER_NUMBERS, LIFE_CYCLE_MASTER_NUMBERS);
  assert.notEqual(NAME_MASTER_NUMBERS, CHALLENGE_COMPONENT_MASTER_NUMBERS);
});

test("TC-LATER-MASTER and the name policy stop at 11, 22 and 33", () => {
  const eleven = reduceUntilPolicy(119, NAME_MASTER_NUMBERS);
  assert.equal(eleven.result, 11);
  assert.equal(eleven.master, 11);
  assert.equal(eleven.unappliedRoot, 2);
  assert.deepEqual(eleven.steps, [11]);

  const twentyTwo = reduceUntilPolicy(589, NAME_MASTER_NUMBERS);
  assert.equal(twentyTwo.result, 22);
  assert.equal(twentyTwo.unappliedRoot, 4);

  const thirtyThree = reduceUntilPolicy(33, NAME_MASTER_NUMBERS);
  assert.equal(thirtyThree.result, 33);
  assert.equal(thirtyThree.master, 33);
  assert.equal(thirtyThree.unappliedRoot, 6);
  assert.deepEqual(thirtyThree.steps, []);

  const sixtySix = reduceUntilPolicy(66, NAME_MASTER_NUMBERS);
  assert.deepEqual(sixtySix.steps, [12, 3]);
  assert.equal(sixtySix.result, 3);
  assert.equal(sixtySix.master, null);

  const fortyFour = reduceUntilPolicy(44, NAME_MASTER_NUMBERS);
  assert.deepEqual(fortyFour.steps, [8]);
  assert.equal(fortyFour.master, null);

  assert.equal(reduceUntilPolicy(38, NAME_MASTER_NUMBERS).result, 11);
  assert.deepEqual(reduceUntilPolicy(10, NAME_MASTER_NUMBERS).steps, [1]);
  assert.equal(reduceUntilPolicy(8, NAME_MASTER_NUMBERS).result, 8);
  assert.deepEqual(reduceUntilPolicy(8, NAME_MASTER_NUMBERS).steps, []);
});

test("life cycles keep 11 and 22 and reduce 33 to 6", () => {
  assert.equal(reduceUntilPolicy(11, LIFE_CYCLE_MASTER_NUMBERS).result, 11);
  assert.equal(reduceUntilPolicy(22, LIFE_CYCLE_MASTER_NUMBERS).result, 22);
  const thirtyThree = reduceUntilPolicy(33, LIFE_CYCLE_MASTER_NUMBERS);
  assert.deepEqual(thirtyThree.steps, [6]);
  assert.equal(thirtyThree.result, 6);
  assert.equal(thirtyThree.master, null);
  assert.deepEqual(reduceUntilPolicy(19, LIFE_CYCLE_MASTER_NUMBERS).steps, [10, 1]);
  assert.equal(reduceUntilPolicy(13, LIFE_CYCLE_MASTER_NUMBERS).result, 4);
  assert.equal(reduceUntilPolicy(14, LIFE_CYCLE_MASTER_NUMBERS).result, 5);
  assert.equal(reduceUntilPolicy(16, LIFE_CYCLE_MASTER_NUMBERS).result, 7);
  assert.deepEqual(reduceUntilPolicy(25, LIFE_CYCLE_MASTER_NUMBERS).steps, [7]);
});

test("challenge components reduce master numbers to a single digit", () => {
  assert.equal(reduceUntilPolicy(11, CHALLENGE_COMPONENT_MASTER_NUMBERS).result, 2);
  assert.equal(reduceUntilPolicy(22, CHALLENGE_COMPONENT_MASTER_NUMBERS).result, 4);
  assert.equal(reduceUntilPolicy(33, CHALLENGE_COMPONENT_MASTER_NUMBERS).result, 6);
  assert.deepEqual(reduceUntilPolicy(25, CHALLENGE_COMPONENT_MASTER_NUMBERS).steps, [7]);
  assert.equal(reduceUntilPolicy(0, CHALLENGE_COMPONENT_MASTER_NUMBERS).result, 0);
});

test("the life path and pinnacle lists are explicit even when the masters match the name", () => {
  assert.equal(reduceUntilPolicy(29, LIFE_PATH_MASTER_NUMBERS).result, 11);
  assert.equal(reduceUntilPolicy(40, PINNACLE_MASTER_NUMBERS).result, 4);
  assert.equal(reduceUntilPolicy(33, PINNACLE_MASTER_NUMBERS).result, 33);
  assert.notEqual(LIFE_PATH_MASTER_NUMBERS, PINNACLE_MASTER_NUMBERS);
  assert.notEqual(PINNACLE_MASTER_NUMBERS, NAME_MASTER_NUMBERS);
});
