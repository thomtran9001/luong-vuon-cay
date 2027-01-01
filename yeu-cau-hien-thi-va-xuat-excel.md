# Yêu cầu DE: hiển thị và xuất Excel bảng lương trên app vườn cây

## Mục tiêu

Trên app vườn cây (https://vuoncay.chuse-gialai.com), số trên **màn hình** và số trong file **Tải Excel (.xlsx)** phải hiển thị giống **web lương**.

## Hiện trạng

Đối chiếu web lương với file Excel xuất từ web lương (đội Ia Glai, T12/2026, bảng Lương khai thác):

| Cột | Trên web | Trong Excel |
|---|---|---|
| Sản lượng | 916,775 | 916.775332245635 |
| Công | 15,5 | 15.548 |
| Thành tiền | 13.840.972 | 13,840,972 |

File Excel tải từ app vườn cây: cột thành tiền đang chưa làm tròn, còn hiện số sau dấu phẩy.

## Yêu cầu

Áp dụng cho tất cả bảng lương, cả màn hình và file Excel.

| Loại cột | Số chữ số sau dấu phẩy | Định dạng Excel |
|---|---|---|
| Thành tiền (lương, phụ cấp, khấu trừ, tổng) | 0 | `#,##0` |
| Sản lượng | 3 | `#,##0.000` |
| Công | 1 | `#,##0.0` |
| Hệ số lương, TN VK | 2 | `#,##0.00` |

Cột không có trong bảng trên: làm theo đúng cột tương ứng trên web lương.

## Quy tắc làm tròn

1. **Thành tiền:** công thức trong Excel bọc `ROUND(..., 0)`. Ví dụ: `=ROUND(công * đơn_giá, 0)`.
2. **Công, sản lượng, hệ số:** chỉ định dạng hiển thị, **không** làm tròn giá trị, để tiền tính ra không đổi.
3. **Dòng cộng, dòng tổng:** cộng các số chưa làm tròn rồi mới làm tròn.
4. **Công thức đã có `ROUND` sẵn** (ĐPCĐ, BHXH): giữ nguyên.
5. File Excel vẫn phải có công thức, không dán giá trị.

Dấu ngăn cách hàng nghìn và thập phân (`.` hoặc `,`) hiển thị theo cài đặt vùng của máy mở file.

## Nghiệm thu

Cùng tháng, cùng đội, so ba nơi: app vườn cây, Excel tải từ app, web lương.

- [ ] Từng ô thành tiền khớp đến từng đồng.
- [ ] Sản lượng hiện 3 chữ số, công hiện 1 chữ số sau dấu phẩy.
- [ ] Dòng cộng khu vực và dòng tổng khớp.
- [ ] Bấm vào ô thành tiền thấy công thức có `ROUND`.
