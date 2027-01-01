# Yêu cầu: Phân quyền Bảng lương

App Chăm sóc vườn cây · Người dùng → Người dùng & quyền → Vai trò & quyền · Ngày 01/01/2027

## 1. Hiện trạng

- Bảng phân quyền chưa có quyền nào riêng cho Bảng lương.
- Menu Bảng lương hiện theo vai trò quy định cứng trong code: Quản trị, Kế toán, Tổ trưởng.
- Trong Bảng lương, Kế toán và Tổ trưởng chỉ được xem. Tổ trưởng chỉ nhận số của đội mình.
- Trong bảng quyền, Quản trị đổi được mọi ô, trừ ô "Quản lý người dùng, vai trò, quyền" của chính Quản trị (luôn tích, bị khóa).

*Hiện trạng đọc từ màn hình phân quyền và mã giao diện, chưa đăng nhập thử bằng tài khoản Tổ trưởng.*

## 2. Quyền cần thêm (nhóm "Bảng lương")

| Quyền | Người nghiệm thu | Kế toán | Quản trị | Cán bộ phúc tra | Tổ trưởng |
|---|:-:|:-:|:-:|:-:|:-:|
| Xem (truy cập) Bảng lương | – | ✓ | ✓ | – | ✓ |
| Điền các ô nhập tay ở Lương khai thác | – | – | ✓ | – | ✓ |
| Thêm nhân viên ở Gián tiếp, Bốc xếp | – | – | ✓ | – | ✓ |
| Sửa đơn giá Bảng lương | – | – | ✓ | – | ✓ |
| Sửa Tham số | – | – | ✓ (cố định) | – | – (cố định) |

"Cố định": không ai tích hoặc bỏ tích được. Sửa Tham số chỉ dành cho Quản trị.

## 3. Yêu cầu kỹ thuật

1. Ẩn/hiện menu, nút và ô nhập theo các quyền trên, thay cho cách quy định cứng theo vai trò.
2. Server kiểm tra quyền khi lưu, không chỉ ẩn trên giao diện.
3. Tổ trưởng chỉ xem và điền số của đội mình.
4. Khi Tổ trưởng lưu, server chỉ cập nhật phần được phép của đội đó, không ghi đè toàn bộ bảng lương. Hiện app gửi cả khối dữ liệu khi lưu, nên nếu chỉ mở khóa ô nhập thì dữ liệu đội khác có nguy cơ bị mất.
5. Bỏ tích quyền thì thu hồi ngay, giống các quyền hiện có.
6. Tháng đã hoàn tất thì không ai được thêm, sửa.

## 4. Cần chốt

- **Đơn giá:** Tổ trưởng được sửa đơn giá nào? Nếu là đơn giá dùng chung, một Tổ trưởng sửa sẽ làm đổi lương của đội khác.
- **Thêm nhân viên:** Tổ trưởng chỉ được chọn công nhân của đội mình, hay của mọi đội?
