# Yêu cầu DE: Lương A1 trên app vườn cây giống web lương

Lập ngày 01/01/2027. Áp dụng: https://vuoncay.chuse-gialai.com, Khai thác · Chi tiết.

**Thứ tự ưu tiên:** với Lương A1, file này thay cho `yeu-cau-hien-thi-va-xuat-excel.md` ở chỗ làm tròn (Excel không ROUND thành tiền A1).

## 1. Hiện trạng

Tab **Lương A1** tháng 12/2026 đang 0,000 kg, "Không có dữ liệu". Code hiện tại chưa lấy tỷ lệ kết chuyển từ app nhà máy.

## 2. Tính A1

Cách lấy tỷ lệ: theo `Yeu cau DE keo ty le ket chuyen luong A1.md` (cập nhật thêm ngày 31/12).

| Số | Công thức |
|---|---|
| Quy khô A1 mỗi ngày | quy khô mủ nước loại 1 của công nhân trong ngày × tỷ lệ kết chuyển ngày đó |
| S.lượng A1 | cộng quy khô A1 các ngày trong kỳ |
| Thành tiền | S.lượng × đơn giá mủ nước loại 1 của khu vực × hệ số XL |
| Tổng cộng: Sản lượng, Thành tiền | bằng S.lượng, Thành tiền ở trên |
| Trừ ĐPCĐ 0,5% | Tổng thành tiền × 5 / 1000 |
| Số tiền còn nhận | Tổng thành tiền − ĐPCĐ |
| Số tiền đề nghị ứng | ROUND(Còn nhận / 10000; 0) × 10000 |

- Chỉ số tiền đề nghị ứng được làm tròn. **Mọi số khác của bảng A1 giữ nguyên số lẻ**, kể cả ĐPCĐ A1 (code hiện đang `Math.round` ĐPCĐ A1: bỏ).
- Đơn giá: lấy ở Đơn giá mủ, lần đặt giá mới nhất tính đến ngày cuối kỳ.
- Dòng tổng khu vực và TỔNG CỘNG: cộng số chưa làm tròn.

## 3. Hạch toán và Lương khai thác phải trừ A1

- **Hạch toán**, mủ nước loại 1 ngày thường = tổng quy khô loại 1 − phần ngày lễ − S.lượng A1 cả kỳ.
- Tiền ngày thường tính trên sản lượng **đã trừ A1**.
- **Lương khai thác**: SL thường và Tiền SL thường lấy theo Hạch toán đã trừ. Không trừ lần thứ hai.
- Các tổng phía sau (tổng tiền lương, được thanh toán, khấu trừ tính theo lương, còn nhận) tính lại theo số đã trừ.
- Chỉ trừ mủ nước loại 1. Mủ tươi, chấm công và các loại mủ khác giữ nguyên.
- Bảng tổng hợp toàn đội phải cộng lại A1, để không mất sản lượng.
- Code đã có bước trừ `a1q`. Cần đưa số A1 thật vào và **bỏ làm tròn 3 số (`r3`)** ở quy khô và phép trừ.

### Làm tròn ở Hạch toán và Lương khai thác (bắt buộc ROUND)

Khác với A1, **tiền ở Hạch toán và Lương khai thác phải ROUND 0**, đúng theo sheet lương. Sản lượng không làm tròn: trừ A1 bằng số đủ lẻ, rồi mới ROUND khi tính tiền.

| Khoản | Công thức |
|---|---|
| Tiền mủ từng loại, từng công nhân | `ROUND(ROUND(sản lượng × đơn giá; 0) × hệ số XL; 0)` |
| Tiền tự quản, khối lượng, bơm mủ | ROUND 0 |
| ĐPCĐ, BHXH, thuế TNCN | ROUND 0, giữ công thức đã chốt |

Trên Excel, các ô tiền này có công thức bọc `ROUND(...; 0)`.

## 4. Hiển thị trên màn hình

Hai bảng đặt cạnh nhau (màn hẹp thì xuống dòng).

**Bảng 1: "Bảng lương A1 · KỲ dd/mm/yyyy – dd/mm/yyyy"**

| STT | Họ và tên | XL KT | Mủ nước loại 1: S.lượng | Mủ nước loại 1: Thành tiền | Tổng cộng: Sản lượng | Tổng cộng: Thành tiền | Trừ ĐPCĐ 0,5% | Số tiền còn nhận |
|---|---|---|---|---|---|---|---|---|

- Mỗi khu vực: dòng "KHU VỰC n – ĐỘI X" (chữ ĐƠN GIÁ ở cột S.lượng, giá ở cột Thành tiền), các công nhân, dòng "TỔNG KHU VỰC n". Cuối bảng là "TỔNG CỘNG".
- STT đánh lại từ 1 ở mỗi khu vực.

**Bảng 2: "Danh sách đề nghị ứng lương"**: STT, Họ và tên, Số tiền, Ký nhận tiền; cùng cách chia khu vực và dòng tổng.

**Định dạng số (kiểu Việt Nam):** sản lượng 3 số lẻ (`246,299`), tiền 0 số lẻ (`3.754.084`). Chỉ là hiển thị, không làm tròn giá trị.

## 5. Tải Excel

- Sheet 1 **"Lương A1"**, sheet 2 **"Ứng lương"**, cùng cột và dòng như màn hình. Theo đúng đội, khu vực đang chọn.
- Dòng 1 là tiêu đề: `BẢNG LƯƠNG CÔNG NHÂN KHAI THÁC · <ĐỘI> · <kỳ> · Lương A1` (thêm `· Khu vực n` nếu đang lọc). Sheet 2 thay `Lương A1` bằng `DANH SÁCH ĐỀ NGHỊ ỨNG LƯƠNG`.
- **Ô số hiện đủ số lẻ**, tối đa 15 chữ số có nghĩa của Excel (`246.298667754364`). Không ROUND, trừ cột đề nghị ứng.
- Định dạng mỗi ô theo số chữ số lẻ thật của giá trị; số nguyên dùng `#,##0`.
- Ô tính toán có công thức (yêu cầu chung của app), kết quả bằng đúng số web lương.
- Trình bày: tiêu đề đậm cỡ 13; hàng tên cột nền `#2E7D32` chữ trắng đậm; dòng khu vực nền `#EEEEEE` đậm; dòng tổng khu vực đậm; TỔNG CỘNG nền `#FFF3E0` đậm; viền `#9E9E9E`; cố định hàng tiêu đề và 3 cột đầu; in A4 ngang, vừa 1 trang rộng.

## 6. Nghiệm thu (đội Ia Glai, T12/2026)

Trần Thị Luyến, KV1, xếp loại K, hệ số 1, đơn giá 15.242:

| Mục | Màn hình | Giá trị đầy đủ |
|---|--:|--:|
| S.lượng A1 | 246,299 | 246,298667754364 |
| Thành tiền A1 | 3.754.084 | 3.754.084,29391202 |
| Trừ ĐPCĐ | 18.770 | 18.770,4214695601 |
| Còn nhận | 3.735.314 | 3.735.313,87244246 |
| Đề nghị ứng | 3.740.000 | 3.740.000 |
| Hạch toán loại 1 sau khi trừ | 841,975 | 841,975332245636 |
| Tiền mủ nước loại 1 (đã ROUND) | 12.833.388 | 12.833.388 |

Kiểm tra: 1.088,274 (tổng loại 1) − 246,299 (A1) = 841,975.

- [ ] Từng người, từng khu vực, tổng cộng khớp web lương.
- [ ] Hạch toán và Lương khai thác đã trừ A1, không trừ hai lần.
- [ ] Excel tải từ app khớp Excel tải từ web lương.
