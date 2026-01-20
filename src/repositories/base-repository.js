const AppError = require('../utils/errors/app-errors');
const { StatusCodes } = require('http-status-codes');

class CrudRepository {
  constructor(model) {
    this.model = model;
  }

  async create(data, transaction = null) {
    return await this.model.create(data, { transaction });
  }

  async get(id, options = {}) {
    const record = await this.model.findByPk(id, options);
    if (!record) {
      throw new AppError('Resource not found', StatusCodes.NOT_FOUND);
    }
    return record;
  }

  async getAll(filter = {}, options = {}) {
    return await this.model.findAll({
      where: filter,
      ...options
    });
  }

  async update(id, data, transaction = null) {
    const [affectedRows] = await this.model.update(
      data,
      {
        where: { id },
        transaction
      }
    );

    if (!affectedRows) {
      throw new AppError('Resource not found', StatusCodes.NOT_FOUND);
    }

    return this.get(id);
  }

  async delete(id, transaction = null) {
    const deletedRows = await this.model.destroy({
      where: { id },
      transaction
    });

    if (!deletedRows) {
      throw new AppError('Resource not found', StatusCodes.NOT_FOUND);
    }

    return true;
  }
}

module.exports = CrudRepository;
