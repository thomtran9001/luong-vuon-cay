# Tổ trưởng không chọn được ký hiệu ở bảng chấm công khai thác

**Ngày ghi nhận:** 02/01/2027
**App:** https://vuoncay.chuse-gialai.com/luong/ct
**File liên quan:** `luong/app.js` (bản `?v=33`)

## Hiện trạng

Theo code, tài khoản **Tổ trưởng** mở được **Khai thác · Chi tiết → Chấm công** nhưng các ô chọn ký hiệu bị khóa.

| Màn | Tổ trưởng chọn/điền được |
|---|---|
| Khai thác · Chi tiết → Chấm công | Không |
| Khai thác · Chi tiết → Lương khai thác (ô xanh) | Có |
| Gián tiếp → Chấm công | Có |

## Mong muốn

Tổ trưởng chọn được ký hiệu cho các ngày không có SP và điền được ghi chú, chỉ với đội của mình. Số phải lưu được lên server.

## Nguyên nhân

Vai trò Tổ trưởng đã được cấp quyền `luongInput`, nhưng hàm `SUA_MAN` chỉ áp quyền này cho tab `kx`. Ở tab `cc`, hàm trả về rỗng nên `isLocked()` khóa toàn bộ ô.

Trang Người dùng & quyền không có ô nào riêng cho chấm công khai thác, nên không xử lý được bằng cách tích quyền.

## Đề xuất sửa

Hiện tại:

```js
const SUA_MAN=()=>S.screen==='ct'&&S.tab.ct==='kx'?'luongInput':['bx','gt'].includes(S.screen)?'luongStaff':S.screen==='dg'?'luongPrice':'';
```

Sửa thành:

```js
const SUA_MAN=()=>S.screen==='ct'&&['kx','cc'].includes(S.tab.ct)?'luongInput':['bx','gt'].includes(S.screen)?'luongStaff':S.screen==='dg'?'luongPrice':'';
```

## Cần DE kiểm tra thêm

- Server (`PUT /luong/state/team`) có nhận và lưu `cckt` (chấm công) và `ccgc` (ghi chú) của tổ trưởng không. Phần này chưa kiểm tra được.
- Dòng thông báo "Được sửa" ở tab Chấm công đang mô tả là "Các ô nhập tay (ô xanh) của Lương khai thác", nên chỉnh lại câu chữ cho đúng.

## Cách test sau khi sửa

1. Đăng nhập một tài khoản tổ trưởng, ví dụ `totruong.f`.
2. Vào Khai thác · Chi tiết → Chấm công, tháng 12/2026.
3. Chọn ký hiệu ở một ngày không có SP và nhập một ghi chú.
4. Tải lại trang, kiểm tra ký hiệu và ghi chú vẫn còn.
5. Đăng nhập Quản trị, kiểm tra thấy đúng số vừa nhập.
6. Kiểm tra tổ trưởng vẫn chỉ xem được đội của mình và không sửa được Tham số.

*Kết luận dựa trên việc đọc code và trang Người dùng & quyền, chưa đăng nhập thử bằng tài khoản tổ trưởng.*
