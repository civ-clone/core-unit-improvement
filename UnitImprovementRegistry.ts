import {
  EntityRegistry,
  IEntityRegistry,
} from '@civ-clone/core-registry/EntityRegistry';
import Unit from '@civ-clone/core-unit/Unit';
import UnitImprovement from './UnitImprovement';

export interface IUnitImprovementRegistry
  extends IEntityRegistry<UnitImprovement> {
  getByUnit(unit: Unit): UnitImprovement[];
}

export class UnitImprovementRegistry
  extends EntityRegistry<UnitImprovement>
  implements IUnitImprovementRegistry
{
  // A unit's strength asks for its improvements several times over (its promotions, whether it's fortified), so this is
  //  a map read rather than a scan of every unit's. An improvement's unit never changes.
  private _byUnit = this.index(
    (improvement: UnitImprovement): Unit => improvement.unit()
  );

  constructor() {
    super(UnitImprovement);
  }

  getByUnit(unit: Unit): UnitImprovement[] {
    return this._byUnit.get(unit);
  }
}

export const instance: UnitImprovementRegistry = new UnitImprovementRegistry();

export default UnitImprovementRegistry;
