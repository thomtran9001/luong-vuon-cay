# So sánh thứ tự công nhân tháng 12/2026

Đọc lúc khoảng 21:40 ngày 02/01/2027. Chuẩn so sánh là tab **Lương trực tiếp** trong sheet "[CS CHƯ SÊ] LƯƠNG CN KHAI THÁC". So trên 44 nhóm đội/khu vực trùng tên.

## Tổng quan

| Tình trạng | Danh mục Công nhân | Khai thác · Chi tiết |
|---|---:|---:|
| Trùng thứ tự | 17 | 2 |
| Cùng người nhưng sai thứ tự | 12 | 33 |
| Danh sách người khác | 15 | 9 |

## Danh mục Công nhân

**Trùng thứ tự (17 nhóm)**
- Đội 8: KV1, KV2, KV3
- Đội 9: KV1, KV2, KV3
- Ia Glai: KV1, KV4, KV6
- Ia Tiêm: KV1
- Ia Hlốp: KV5
- Đội 5: KV2
- Đội 6: KV2
- Đội 12: KV2, KV5
- KDang: KV1, KV7

**Cùng người nhưng sai thứ tự (12 nhóm)**
- Ia Glai: KV2, KV3, KV5
- Ia Hlốp: KV2, KV4
- Ia Lâu: KV1, KV2, KV3
- Đội 5: KV3, KV4
- Đội 12: KV4
- KDang: KV8

**Danh sách người khác (15 nhóm)**
- Ia Tiêm: KV2
- Ia Hlốp: KV1, KV3, KV6
- Ia Ko: KV1, KV2, KV3
- Đội 5: KV1
- Đội 6: KV1
- Đội 12: KV1, KV3
- KDang: KV2, KV3, KV5, KV6

## Khai thác · Chi tiết

**Trùng thứ tự (2 nhóm):** Ia Glai KV6, Ia Hlốp KV5.

**Danh sách người khác (9 nhóm):** Ia Hlốp KV3 và KV6, Ia Ko KV2, KDang KV3, KV5 và KV6, Đội 6 KV1, Đội 12 KV1 và KV3.

**Còn lại (33 nhóm):** cùng người nhưng sai thứ tự.

Ví dụ:

| Nhóm | Sheet | Khai thác · Chi tiết |
|---|---|---|
| Ia Glai KV1, người đầu tiên | Trần Thị Luyến | Kpă Phan |
| Đội 9 KV3, vị trí thứ 9 | Đỗ Thị Quý | Tống Xuân Lực |

## Nhận định

- Đội 9 KV3 trong danh mục đúng thứ tự sheet nhưng ở Khai thác · Chi tiết lại sai. Nhiều khả năng bảng lương không lấy thứ tự từ danh mục (chưa xác minh trong code).
- Sheet đi theo cột `stt` của `dim_nhan_vien` ở 45/48 nhóm của sheet, ngoại lệ là 3 khu vực Ia Lâu. Chỉ tính những người tra được STT.
- Khác danh sách người chưa chắc là lỗi: danh mục có thể gồm người không có trong bảng lương khai thác.

## Chưa so được

- Sheet ghi "Đội 1" và "Đội 3", app không có nhóm trùng tên. Có thể là Bờ Ngoong (tổng ở Khai thác · Chi tiết bằng nhau, 77 người), nhưng cách chia khu vực khác.
- KDang KV4 có trên sheet nhưng không có trên app.

## Việc cần làm

- [ ] DE cho bảng lương sắp công nhân theo STT của danh mục.
- [ ] Sửa thứ tự trong danh mục ở 12 nhóm sai (có nút **Sắp xếp thứ tự** để kéo thả).
- [ ] Kiểm tra 15 nhóm khác danh sách người.
- [ ] Chốt thứ tự chuẩn cho Ia Lâu (sheet không theo `stt`).
- [ ] Xác nhận "Đội 1", "Đội 3" trên sheet ứng với đội nào trên app.
