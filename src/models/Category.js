const { Schema, model } = require('mongoose');

const schema = new Schema({
  name: { type: String, required: true, trim: true },
  parent: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
}, { timestamps: true });
schema.index({ name: 1, parent: 1 }, { unique: true });

module.exports = model('Category', schema);
