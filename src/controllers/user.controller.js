const httpStatus = require('http-status');
const User = require('../models/user.model');
const asyncHandler = require('../utils/asyncHandler');
const { fetchDemoInfo } = require('../services/external.service');

// POST /api/users
const createUser = asyncHandler(async (req, res) => {
  const user = await User.create(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: user });
});

// GET /api/users
const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 }).lean();

  // demo: also call a 3rd‑party API in the same route
  let external = null;
  try {
    external = await fetchDemoInfo();
  } catch (e) {
    // don't fail your endpoint if external provider is flaky
    external = { note: 'External API failed (ignored in demo)' };
  }

  res.json({ success: true, data: users, external });
});

module.exports = { createUser, listUsers };
