const { Person, Unit, Membership } = require('../models/FamilyUnit');

async function canEnterLobby(userId, unitId, models = { Person, Unit, Membership }) {
  if (!userId || typeof unitId !== 'string' || !/^[a-f\d]{24}$/i.test(unitId)) return false;
  const [unit, person] = await Promise.all([
    models.Unit.exists({ _id: unitId, state: 'ACTIVE' }),
    models.Person.findOne({ userId }).select('_id').lean()
  ]);
  if (!unit || !person) return false;
  return Boolean(await models.Membership.exists({ unitId, personId: person._id, role: { $in: ['ADMIN', 'EDITOR', 'READONLY'] } }));
}
module.exports = { canEnterLobby };
