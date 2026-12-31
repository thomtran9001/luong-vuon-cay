# Yêu cầu sửa công thức trên app (gửi DE)

Ngày: 31/12/2026. App: vuoncay.chuse-gialai.com/luong

Áp dụng cho khai thác, bốc xếp, gián tiếp, gồm cả file Excel xuất ra (Excel cần có công thức).

## 1. ĐPCĐ: thêm ROUND

X = Tổng tiền lương (không gồm ăn ca) − BHXH − Truy thu BHXH

    ĐPCĐ = ROUND(IF(X > Lương cơ sở × 10; Lương cơ sở / 10; X × 0,5%); 0)

Hiện app (hàm `dpcd`) chưa làm tròn.

## 2. BHXH: thêm ROUND

    BHXH = ROUND((HSLCB + PCKV + PCTN + HSLCB × TNVK) × Mức lương vùng × 10,5%; 0)

Hiện app chưa làm tròn.

## 3. BHXH gián tiếp: không cộng PC chức vụ

App đang cộng PC chức vụ vào hệ số đóng (hàm `hsTong`). Công thức ở mục 2 không có khoản này.

## Lưu ý

- Làm tròn trên từng người, rồi mới cộng tổng.
- Phần KTCB chưa được kiểm tra trên app, nhờ DE xem thêm.
- `t11data.js` và `thngaydata.js` trong repo là dữ liệu giả, không chép vào app.

## Tính năng repo có, app chưa có

1. Tổng hợp theo ngày (`thngay.js`): 3 tab Sản lượng mủ tươi, Sản lượng quy khô, Chấm công.
2. Tìm theo CCCD hoặc tên để thêm công nhân ở Bốc xếp, Gián tiếp (`cn.js`).
