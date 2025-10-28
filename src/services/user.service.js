const { Op } = require('sequelize');
const User = require('../model/users');
const Department = require('../model/department');
const sequelize = require('../model/database');

exports.getAllUsers = async (page = 1, limit = 10, search = '') => {
  const offset = (page - 1) * limit;
  const whereClause = search
    ? {
        [Op.or]: [
          { first_name: { [Op.like]: `%${search}%` } },
          { last_name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
          { role: { [Op.like]: `%${search}%` } },
          { department: { [Op.like]: `%${search}%` } },
          sequelize.where(
            sequelize.fn('CONCAT', sequelize.col('first_name'), ' ', sequelize.col('last_name')),
            { [Op.like]: `%${search}%` }
          ),
        ],
      }
    : {};

  const { count, rows } = await User.findAndCountAll({
    where: whereClause,
    include: [{ model: Department, as: 'department' }],
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['id', 'DESC']],
  });

  return {
    users: rows,
    totalPages: Math.ceil(count / limit),
    currentPage: parseInt(page),
    totalUsers: count,
  };
};

exports.getUserById = async (id) => {
  return await User.findOne({
    where: { id },
    include: [{ model: Department, as: 'department' }],
  });
};

exports.createUser = async (body) => {
  const user = await User.create({
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    phone: body.phone,
    age: body.age,
    gender: body.gender,
    dept_id: body.dept_id,
    role: body.role,
    joining_date: body.joining_date,
    is_active: body.is_active,
    rating: body.rating,
    description: body.description,
    tags: body.tags?.toString() || "",
    profile_color: body.profile_color,
    start_availability: body.start_availability,
    end_availability: body.end_availability ,
    resume: body.resume,
    profile_picture: body.profile_picture,
    agreement: body.agreement,
  });
  return user;
};




exports.updateUser = async (id, data) => {
  const [updated] = await User.update(data, { where: { id } });
  if (!updated) return null;
  return await User.findByPk(id, { include: [{ model: Department, as: 'department' }] });
};

exports.getAllDepartments = async () => {
  return await Department.findAll({ order: [['name', 'ASC']] });
};
