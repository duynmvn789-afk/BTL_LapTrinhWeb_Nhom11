import User from '../models/User.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({ user: req.user });
});

export const updateMe = asyncHandler(async (req, res) => {
  const { name, phone, currentPassword, password } = req.body;
  const user = await User.findById(req.user._id).select('+password');
  if (!user) {
    throw new AppError('Không tìm thấy tài khoản', 404);
  }

  if (name !== undefined) user.name = name;
  if (phone !== undefined) user.phone = phone;
  if (password !== undefined && String(password).trim() !== '') {
    if (!currentPassword || !(await user.comparePassword(currentPassword))) {
      throw new AppError('Mật khẩu hiện tại không chính xác', 401);
    }
    user.password = password;
  }

  await user.save();

  res.status(200).json({
    message: 'Cập nhật hồ sơ thành công',
    user: user.toPublicJSON(),
  });
});

export const deleteMe = asyncHandler(async (req, res) => {
  await User.findByIdAndDelete(req.user._id);
  res.status(200).json({ message: 'Đã xóa tài khoản thành công' });
});
