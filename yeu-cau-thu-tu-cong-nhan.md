# Yêu cầu DE: thứ tự công nhân trên app vườn cây

## Yêu cầu

Công nhân trong các bảng lương trên app vườn cây (https://vuoncay.chuse-gialai.com), cả trên màn hình và file **Tải Excel (.xlsx)**, xếp **đúng theo thứ tự trong `dim_nhan_vien`**.

## Nguồn thứ tự

Google Sheet **[CS CHƯ SÊ] LƯƠNG CN KHAI THÁC**, tab `dim_nhan_vien`:

https://docs.google.com/spreadsheets/d/1vdOm6Y5c2IwJq4Oqk82-HXFxujapXwE7sCK4edMkjMU/edit#gid=910000006

Đọc thứ tự dòng trong tab này từ trên xuống. Sheet chỉ mở cho tài khoản đã được chia sẻ.

## Quy tắc

- Không tự sắp lại theo tên, CCCD hay tiêu chí khác.
- Bảng chia theo đội, khu vực: giữ nguyên cách chia, trong mỗi nhóm xếp theo thứ tự của `dim_nhan_vien`.
- Khi lọc hoặc tìm kiếm, các dòng còn lại vẫn giữ thứ tự đó.

## Nghiệm thu

- [ ] Chọn một đội, thứ tự công nhân trên app khớp `dim_nhan_vien`.
- [ ] File Excel tải từ app có cùng thứ tự với màn hình.
- [ ] Lọc theo khu vực và tìm theo tên, thứ tự không đổi.
