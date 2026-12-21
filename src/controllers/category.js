const { Category, Ad } = require('../models');
const { fail } = require('../utils');

exports.list = async (req, res) => {
  const all = await Category.find().sort('name').lean();
  const data = all.filter((c) => !c.parent)
    .map((c) => ({ ...c, subcategories: all.filter((s) => String(s.parent) === String(c._id)) }));
  res.json({ success: true, data });
};

exports.create = async (req, res) => {
  if (req.data.parent && !(await Category.exists({ _id: req.data.parent, parent: null })))
    fail(400, 'Parent must be an existing top-level category');
  res.status(201).json({ success: true, data: await Category.create(req.data) });
};

exports.update = async (req, res) => {
  const data = await Category.findByIdAndUpdate(req.params.id, { name: req.data.name }, { new: true });
  if (!data) fail(404, 'Category not found');
  res.json({ success: true, data });
};

exports.remove = async (req, res) => {
  const { id } = req.params;
  if (await Category.exists({ parent: id }) || await Ad.exists({ category: id }))
    fail(409, 'Category still has subcategories or jobs');
  if (!(await Category.findByIdAndDelete(id))) fail(404, 'Category not found');
  res.json({ success: true, message: 'Category deleted' });
};
