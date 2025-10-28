const userService = require('../services/user.service');


exports.getAllUsers = async (req, res) => {
  console.log('/api/users - Fetching all users...');
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const search = req.query.search || '';

    const result = await userService.getAllUsers(page, limit, search);
    console.log(`SUCCESS: ${result.totalUsers} users fetched.`);
    return res.status(200).json(result);
  } catch (error) {
    console.error('ERROR Fetching users failed:', error.message);
    return res.status(500).json({ error: error.message });
  }
};


exports.getUserById = async (req, res) => {
  console.log(`GET /api/users/${req.params.id} - Fetching user by ID...`);
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) {
      console.warn('User not found');
      return res.status(404).json({ error: 'User not found' });
    }
    console.log('SUCCESS: User fetched successfully');
    return res.status(200).json(user);
  } catch (error) {
    console.error('ERROR Fetching user failed:', error.message);
    return res.status(500).json({ error: error.message });
  }
};

exports.createUser = async (req, res) => {
  
  console.log('POST /api/users - Creating new user...');
  try {
     const user = await userService.createUser(req.body);
    console.log("create body=======>/n",user);
    
    if (!user || Object.keys(user).length === 0) {
      return res.status(400).json({ error: 'Request body is empty' });
    }

   
    console.log('SUCCESS: New user created:', user.id);
    return res.status(201).json(user);
  } catch (error) {
    console.error('ERROR Creating user failed:', error.message);
    return res.status(500).json({ error: error.message });
  }
};

exports.updateUser = async (req, res) => {
  console.log(`PUT /api/users/${req.params.id} - Updating user...`);
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: 'Request body is empty' });
    }

    const user = await userService.updateUser(req.params.id, req.body);
    if (!user) {
      console.warn('User not found for update');
      return res.status(404).json({ error: 'User not found' });
    }
    console.log('SUCCESS: User updated successfully');
    return res.status(200).json(user);
  } catch (error) {
    console.error('ERROR Updating user failed:', error.message);
    return res.status(500).json({ error: error.message });
  }
};


exports.getAllDepartments = async (req, res) => {
  console.log('/api/departments - Fetching all departments...');
  try {
    const departments = await userService.getAllDepartments();
    return res.status(200).json(departments);
  } catch (error) {
    console.error('ERROR Fetching departments failed:', error.message);
    return res.status(500).json({ error: error.message });
  }
};
