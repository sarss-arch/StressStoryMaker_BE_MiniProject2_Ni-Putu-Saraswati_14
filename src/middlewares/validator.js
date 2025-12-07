exports.validateAssess = (req, res, next) => {
  const { level } = req.body;
  const l = Number(level);
  if (Number.isNaN(l) || l < 1 || l > 10) {
    return res.status(400).json({ success: false, message: 'Level must be a number between 1 and 10.' });
  }
  next();
};
