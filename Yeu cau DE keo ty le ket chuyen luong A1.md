# Yêu cầu DE: kéo tỷ lệ kết chuyển sang lương A1 (tab vườn cây)

Lập ngày 31/12/2026.

## 1. Cần làm gì
Mỗi ngày, lấy **tỷ lệ kết chuyển** từ app nhà máy, nhân với sản lượng mủ nước của từng công nhân để ra **sản lượng A1**, rồi hiện ở tab **Lương A1** của app vườn cây.

Lần xem ngày 29/12, tab này ở app vườn cây đang báo "Không có dữ liệu" cho tháng 12.

## 2. Lấy tỷ lệ ở đâu
App nhà máy → **3. DRC** → **Kết chuyển** → bảng **Các ngày kết chuyển** (cuối trang).

**Tỷ lệ ngày = Giữ lại (kg) ÷ Quy khô (kg)**

**Không làm tròn gì cả, giữ đúng logic sheet đang chạy:** quy khô (từng người, từng khu vực, tổng ngày), tỷ lệ, sản lượng A1 và tiền đều giữ nguyên số lẻ. Màn hình chỉ làm tròn khi hiển thị.
- Số quy khô trên màn hình app đã làm tròn đến kg. DE cần lấy quy khô **chưa làm tròn** từ dữ liệu gốc để chia.
- Ví dụ 02/12: tỷ lệ đúng là `0,241134353873` (theo `rawA1`). Chia số trên màn hình (3.000 ÷ 12.441) ra `0,241138…`, đã khác.
- Cột tỷ lệ % ở mục 4 chỉ để nhìn, **không dùng để tính**.

Chỉ lấy ngày có trạng thái "Kết chuyển · đã chốt". Ngày không có trong bảng thì không có A1.

## 3. Tính cho từng công nhân
- **Mủ nước A1** = mủ nước thực tế trong ngày × tỷ lệ
- **Quy khô A1** = quy khô mủ nước trong ngày × tỷ lệ
- Chỉ tính **mủ nước**, không tính mủ tạp đông, đông chén, đông khối, dây.
- **Sản lượng A1 cả kỳ** = cộng quy khô A1 các ngày.

Ví dụ: công nhân 017184005716, ngày 02/12: mủ nước 84 kg, quy khô 16,8 kg, tỷ lệ 0,241134353873 → mủ nước A1 = 20,255 kg, quy khô A1 = 4,051 kg.

**Tiền A1:**
- Thành tiền = quy khô A1 × đơn giá × hệ số xếp loại, **không làm tròn**.
- ĐPCĐ = thành tiền × 0,5%, **không làm tròn**.
- Còn nhận = thành tiền − ĐPCĐ. Dòng tổng = cộng số chưa làm tròn.
- Riêng cột đề nghị ứng giữ như hiện tại (làm tròn đến 10.000 đồng).
- Đơn giá lấy từ tab **Đơn giá mủ**.

Vì chỉ làm tròn khi hiển thị, cộng tay các số trên màn hình có thể lệch vài đồng so với dòng tổng. Đây là bình thường.

## 4. Số để đối chiếu sau khi làm
| Ngày | Quy khô (kg) | Giữ lại (kg) | Tỷ lệ |
|---|--:|--:|--:|
| 02/12 | 12.441 | 3.000 | 24,11% |
| 03/12 | 11.905 | 3.000 | 25,20% |
| 04/12 | 12.676 | 3.000 | 23,67% |
| 05/12 | 14.986 | 3.500 | 23,36% |
| 06/12 | 11.880 | 3.500 | 29,46% |
| 07/12 | 16.339 | 3.500 | 21,42% |
| 23/12 | 20.133 | 10.000 | 49,67% |
| 24/12 | 18.780 | 7.000 | 37,27% |
| 25/12 | 17.260 | 8.000 | 46,35% |
| 26/12 | 18.751 | 11.500 | 61,33% |
| 27/12 | 19.304 | 10.000 | 51,80% |
| 28/12 | 24.104 | 15.000 | 62,23% |
| 29/12 | 21.308 | 15.000 | 70,40% |
| 30/12 | 16.315 | 10.000 | 61,29% |
| **Cộng** | **236.182** | **106.000** | |

Sheet Lương A1 hiện đến **29/12**, tổng phải là **96.000 kg**. Thêm ngày 30/12 là **106.000 kg**.

## 5. Đã kiểm tra trên sheet lương chính
- Tab `a1_theo_ngay`: **mủ nước A1 = mủ nước trong `rawA1` × tỷ lệ ở mục 4**. Đúng cho 13 ngày đến 29/12, lệch nhiều nhất 0,042 kg mỗi người mỗi ngày. Mỗi ngày có 1–7 mã công nhân không ghép được giữa hai tab nên chưa kiểm.
- Công thức quy khô A1 mới kiểm trên vài người.

## 6. Lưu ý khi đọc `rawA1`
**Không lấy cột `drc` và `ty_le_giu_lai` của `rawA1`.** Các ngày **03, 06, 07, 24, 26, 27, 28/12** phần lớn dòng ghi `drc` = 0 và tỷ lệ là 0 hoặc 1. Tỷ lệ phải lấy từ app nhà máy (mục 2).

Ở app nhà máy, khi chọn từng ngày 02–07/12, cột "Tỷ lệ giữ lại" từng hiện sai (02/12 hiện 31,77% thay vì 24,11%, xem ngày 29/12). Vì vậy hãy tính từ bảng ở mục 2.

## 7. Nhờ DE xác nhận
1. Tỷ lệ này trên nhà kho nằm ở bảng nào? Nếu chưa có thì nhờ đưa lên.
2. `rawA1` chỉ có 4 đội Ia Glai, Ia Hlốp, Ia Ko, Ia Tiêm. Ia Lâu và các đội khác không có A1, đúng không?
3. Mã công nhân không ghép được thì xử lý qua bảng `doi_ma` đúng không?
4. Khi KCS mở chốt và sửa một ngày, A1 của ngày đó có được tính lại không?
