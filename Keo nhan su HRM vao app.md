# Yêu cầu DE: kéo nhân sự từ HRM vào trang Công nhân của app

## 1. Lấy những ai (màn "Danh sách nhân sự" trên HRM)

| Bộ lọc | Giá trị |
|---|---|
| Trạng thái làm việc | Đang làm việc |
| Văn phòng | Đội sản xuất cao su |

- Lấy **toàn bộ**, đủ tất cả các trang, không chỉ 100 người đầu.
- Đúng 2 bộ lọc trên, không thêm điều kiện nào khác.

## 2. Các cột cần có trên app

| Cột trên app | Lấy từ | Ghi chú |
|---|---|---|
| Họ tên | HRM, cột Nhân sự | |
| Số CCCD | HRM | Khóa để ghép. Dạng chữ, đủ 12 số |
| Đội | HRM, cột Khu vực / Chuyên môn | "Đội sản xuất Cao su Ia Ko" → "Đội Ia Ko" |
| Khu vực | Tổ trưởng điền trên app | HRM không có. Đồng bộ không được ghi đè hay xóa trắng |
| Trạng thái | HRM | Đang làm |
| Hệ số lương | HRM | Xác nhận đúng trường |
| PC khu vực | HRM (nếu có) | |
| Thâm niên | HRM (nếu có) | |
| Mức lương đóng BH | HRM (nếu có) | |
| Nợ BH, Tính BH | HRM (nếu có) | Không có thì giữ số đang có trên app |
| STT | Dữ liệu nhập mủ | Không lấy từ HRM, không ghi đè |
| XL KT | Trang Xếp loại kỹ thuật | Không ghi đè |
| Mã, Việc tháng này | App tự sinh | |

Cột "Lấy từ" là đề xuất, DE đối chiếu với cách nút **Đồng bộ HRM** đang làm.

## 3. Cách cập nhật

1. Ghép theo CCCD.
2. Có trên HRM, chưa có trên app: thêm mới, để trống khu vực và đánh dấu "chưa có khu vực" để tổ trưởng điền.
3. Có ở cả hai: cập nhật các cột lấy từ HRM, giữ nguyên khu vực tổ trưởng đã điền. Người chuyển đội thì đánh dấu để tổ trưởng đội mới điền lại khu vực.
4. Có trên app, không còn trong bộ lọc: không xóa, đưa vào danh sách để kiểm tra.
5. Đội đang khóa trên app và số lương tháng 12/2026 (lấy theo Google Sheet) không được thay đổi.
6. Thiếu CCCD hoặc trùng CCCD: không tự ghép, liệt kê ra.

## 4. Nghiệm thu

- Số người theo từng đội trên app bằng số trên HRM với cùng bộ lọc.
- Có danh sách: thêm mới, thay đổi (cũ → mới), không còn trên HRM, lỗi CCCD, chưa có khu vực.
- Khu vực của người đã có trên app không đổi sau khi đồng bộ (trừ người chuyển đội).
