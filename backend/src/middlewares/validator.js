const validateUser = (req, res, next) => {
  const { name, username, email, role, status } = req.body;
  const errors = [];

  if (!name || name.trim() === '') {
    errors.push('Name is required');
  }

  if (!username || username.trim() === '') {
    errors.push('Username is required');
  }

  if (!email || email.trim() === '') {
    errors.push('Email is required');
  } else {
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/;
    if (!emailRegex.test(email)) {
      errors.push('Please provide a valid email address');
    }
  }

  if (!role || role.trim() === '') {
    errors.push('Role is required');
  } else if (!['Admin', 'Manager', 'User'].includes(role)) {
    errors.push('Role must be Admin, Manager, or User');
  }

  if (status && !['ACTIVE', 'INACTIVE'].includes(status)) {
    errors.push('Status must be ACTIVE or INACTIVE');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: errors.join(', '),
    });
  }

  next();
};

module.exports = { validateUser };
