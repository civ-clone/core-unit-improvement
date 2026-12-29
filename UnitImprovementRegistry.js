"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.instance = exports.UnitImprovementRegistry = void 0;
const EntityRegistry_1 = require("@civ-clone/core-registry/EntityRegistry");
const UnitImprovement_1 = require("./UnitImprovement");
class UnitImprovementRegistry extends EntityRegistry_1.EntityRegistry {
    constructor() {
        super(UnitImprovement_1.default);
        // A unit's strength asks for its improvements several times over (its promotions, whether it's fortified), so this is
        //  a map read rather than a scan of every unit's. An improvement's unit never changes.
        this._byUnit = this.index((improvement) => improvement.unit());
    }
    getByUnit(unit) {
        return this._byUnit.get(unit);
    }
}
exports.UnitImprovementRegistry = UnitImprovementRegistry;
exports.instance = new UnitImprovementRegistry();
exports.default = UnitImprovementRegistry;
//# sourceMappingURL=UnitImprovementRegistry.js.map