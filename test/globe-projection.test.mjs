import test from 'node:test';
import assert from 'node:assert/strict';
import { projectGlobe } from '../src/lib/globe-projection.ts';

test('the globe surface and grid rotate with finite projected coordinates', () => {
  const initial = projectGlobe(-15);
  const rotated = projectGlobe(60);
  assert.notEqual(initial.land, rotated.land);
  assert.notEqual(initial.grid, rotated.grid);
  assert.deepEqual(projectGlobe(-15), initial);
  for (const angle of [0, 90, 180, 270, 360]) {
    const { land, grid } = projectGlobe(angle);
    assert.ok(land.length && grid.length);
    assert.doesNotMatch(land + grid, /NaN|Infinity/);
  }
});
