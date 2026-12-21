exports.getMe = (req, res) => res.json({ success: true, data: req.user });

exports.updateMe = async (req, res) => {
  req.user.set(req.data);
  await req.user.save();
  res.json({ success: true, data: req.user });
};
