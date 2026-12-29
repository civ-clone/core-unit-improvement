import Unit from '@civ-clone/core-unit/Unit';
import UnitImprovement from '../UnitImprovement';
import UnitImprovementRegistry from '../UnitImprovementRegistry';
import { expect } from 'chai';

class Fortified extends UnitImprovement {}

class Veteran extends UnitImprovement {}

// Only the unit's identity matters here.
const unit = (): Unit => ({} as Unit);

describe('UnitImprovementRegistry', (): void => {
  it("should give a unit's improvements, in the order they were registered, and no other unit's", (): void => {
    const registry = new UnitImprovementRegistry(),
      [mine, other] = [unit(), unit()],
      fortified = new Fortified(mine),
      veteran = new Veteran(mine),
      theirs = new Veteran(other);

    registry.register(fortified, theirs, veteran);

    expect(registry.getByUnit(mine)).to.eql([fortified, veteran]);
    expect(registry.getByUnit(other)).to.eql([theirs]);
    expect(registry.getByUnit(unit())).to.eql([]);
  });

  it('should leave out an improvement once it is unregistered', (): void => {
    const registry = new UnitImprovementRegistry(),
      mine = unit(),
      fortified = new Fortified(mine),
      veteran = new Veteran(mine);

    registry.register(fortified, veteran);
    registry.unregister(fortified);

    expect(registry.getByUnit(mine)).to.eql([veteran]);
  });

  it("should answer with a list of its own, that a caller can change without changing the registry's", (): void => {
    const registry = new UnitImprovementRegistry(),
      mine = unit(),
      veteran = new Veteran(mine);

    registry.register(veteran);
    registry.getByUnit(mine).pop();

    expect(registry.getByUnit(mine)).to.eql([veteran]);
  });
});
