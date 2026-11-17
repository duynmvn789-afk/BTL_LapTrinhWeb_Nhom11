import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Court from './models/Court.js';

const SAMPLE_COURTS = [
  {
    name: 'Sân Bóng Cỏ Nhân Tạo Mỹ Đình 7v7',
    sportType: 'football',
    district: 'Nam Từ Liêm',
    address: 'Số 18 Lê Đức Thọ, Mỹ Đình 2, Nam Từ Liêm, Hà Nội',
    pricePerHour: 350000,
    openHour: 6,
    closeHour: 23,
    amenities: ['Đèn LED chống chói', 'Bãi gửi xe rộng', 'Nước uống miễn phí', 'Phòng thay đồ', 'Áo bib'],
    imageUrl: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=900&q=80',
    description: 'Mặt cỏ nhân tạo FIFA mới thay đầu năm, thoát nước nhanh, hệ thống đèn LED tiêu chuẩn cho các trận giao hữu buổi tối.',
    status: 'active',
  },
  {
    name: 'Cụm Sân Cầu Lông Thăng Long Arena',
    sportType: 'badminton',
    district: 'Cầu Giấy',
    address: 'Ngõ 68 Trần Thái Tông, Dịch Vọng Hậu, Cầu Giấy, Hà Nội',
    pricePerHour: 120000,
    openHour: 6,
    closeHour: 22,
    amenities: ['Thảm PVC Yonex', 'Điều hòa thoáng khí', 'Cho thuê vợt', 'Bãi gửi xe'],
    imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=900&q=80',
    description: 'Nhà thi đấu trần cao 11m, ánh sáng không lóa mắt, thảm tiêu chuẩn chống trượt phù hợp cả tập luyện lẫn thi đấu phong trào.',
    status: 'active',
  },
  {
    name: 'Pickleball Club Thanh Xuân Pro',
    sportType: 'pickleball',
    district: 'Thanh Xuân',
    address: '102 Ngụy Như Kon Tum, Nhân Chính, Thanh Xuân, Hà Nội',
    pricePerHour: 180000,
    openHour: 6,
    closeHour: 22,
    amenities: ['Mặt sân Acrylic 6 lớp', 'Mái che di động', 'Cho thuê vợt & bóng', 'Khu nghỉ ngơi'],
    imageUrl: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=80',
    description: 'Cụm 6 sân Pickleball chuẩn quốc tế có mái che nắng mưa, cộng đồng chơi sôi nổi mỗi buổi chiều tối.',
    status: 'active',
  },
  {
    name: 'Sân Tennis Công Viên Thống Nhất',
    sportType: 'tennis',
    district: 'Hai Bà Trưng',
    address: '354A Lê Duẩn, Phương Liên, Hai Bà Trưng, Hà Nội',
    pricePerHour: 260000,
    openHour: 6,
    closeHour: 22,
    amenities: ['Sân cứng chuẩn ITF', 'Lưới chắn gió', 'Phòng tắm nóng lạnh', 'Căng tin'],
    imageUrl: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=900&q=80',
    description: 'Không gian nhiều cây xanh thoáng mát, mặt sân bảo dưỡng định kỳ hàng quý, thuận tiện đỗ ô tô.',
    status: 'active',
  },
  {
    name: 'Sân Bóng Rổ Đống Đa Hoop House',
    sportType: 'basketball',
    district: 'Đống Đa',
    address: '27 Huỳnh Thúc Kháng, Láng Hạ, Đống Đa, Hà Nội',
    pricePerHour: 220000,
    openHour: 7,
    closeHour: 22,
    amenities: ['Sàn gỗ trong nhà', 'Bảng rổ kính cường lực', 'Bảng điểm điện tử', 'Nước mát'],
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
    description: 'Sân bóng rổ trong nhà full-court 5v5 chuẩn kích thước, sàn giảm chấn bảo vệ cổ chân.',
    status: 'active',
  },
  {
    name: 'Sân Bóng Mini Cầu Giấy 5v5',
    sportType: 'football',
    district: 'Cầu Giấy',
    address: 'Số 9 Thành Thái, Dịch Vọng, Cầu Giấy, Hà Nội',
    pricePerHour: 280000,
    openHour: 6,
    closeHour: 23,
    amenities: ['Đèn chiếu sáng', 'Trọng tài theo yêu cầu', 'Gửi xe máy miễn phí', 'Quầy nước'],
    imageUrl: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=900&q=80',
    description: 'Vị trí trung tâm Cầu Giấy, dễ đi lại cho sinh viên và dân văn phòng đặt đá giao hữu sau giờ làm.',
    status: 'active',
  },
  {
    name: 'Pickleball Riverside Hoàng Mai',
    sportType: 'pickleball',
    district: 'Hoàng Mai',
    address: '88 Tam Trinh, Mai Động, Hoàng Mai, Hà Nội',
    pricePerHour: 150000,
    openHour: 6,
    closeHour: 22,
    amenities: ['Đèn LED', 'Bãi đỗ xe ô tô', 'Thuê vợt giá sinh viên', 'Wifi miễn phí'],
    imageUrl: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80',
    description: 'Giá mềm cho sinh viên, đặt theo nhóm cực lợi, mặt sân mới kẻ vạch sắc nét.',
    status: 'active',
  },
  {
    name: 'Sân Cầu Lông Bách Khoa Indoor',
    sportType: 'badminton',
    district: 'Hai Bà Trưng',
    address: '42 Tạ Quang Bửu, Bách Khoa, Hai Bà Trưng, Hà Nội',
    pricePerHour: 110000,
    openHour: 6,
    closeHour: 22,
    amenities: ['Thảm tiêu chuẩn', 'Quạt thông gió', 'Bãi gửi xe'],
    imageUrl: 'https://images.unsplash.com/photo-1613918431703-aa50889e3be8?auto=format&fit=crop&w=900&q=80',
    description: 'Đang nâng cấp hệ thống đèn mới, dự kiến hoạt động lại cuối tuần.',
    status: 'maintenance',
  },
];

async function seed() {
  await connectDB(process.env.MONGODB_URI);

  await Promise.all([Court.deleteMany({}), User.deleteMany({})]);

  const [owner] = await User.create([
    {
      name: 'Nguyễn Minh Quân (Chủ sân)',
      email: 'owner@sannhanh.vn',
      password: 'password123',
      phone: '0912345678',
      role: 'owner',
    },
    {
      name: 'Trần Hoàng Nam',
      email: 'khach1@sannhanh.vn',
      password: 'password123',
      phone: '0987654321',
      role: 'customer',
    },
    {
      name: 'Lê Thu Hà',
      email: 'khach2@sannhanh.vn',
      password: 'password123',
      phone: '0978112233',
      role: 'customer',
    },
  ]);

  await Court.create(SAMPLE_COURTS.map((c) => ({ ...c, ownerId: owner._id })));

  console.log('Seed dữ liệu tài khoản và sân SânNhanh thành công!');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Lỗi seed dữ liệu:', err);
  process.exit(1);
});
