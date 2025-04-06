const {
  addProperty,
  getAllProperties,
  getPropertyById,
  deleteProperty,
  updatePropertyById
} = require("../repositories/propertyRepository");

module.exports = {
  createProperty: async (...args) => await addProperty(...args),
  listProperties: async (filters) => await getAllProperties(filters),
  getPropertyDetails: async (id) => await getPropertyById(id),
  removeProperty: async (id) => await deleteProperty(id),
  updateProperty: async (id, ...args) => await updatePropertyById(id, ...args)
};
