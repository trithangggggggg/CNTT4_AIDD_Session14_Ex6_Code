# Bài 6: Nhật ký giao agent dọn src/pricing.js từng bước

- Họ tên: Trí Thắng (trithangggggggg)
- Lớp: CNTT4
- Mô hình agent hiển thị trong ô trò chuyện của Antigravity (ghi "không thấy" nếu không có, ghi "tự dọn tay" nếu hết lượt): Gemini
- Mô hình quyền đang chọn (Request Review, Auto hay Turbo): Request Review

Mức AI: AI-2 (agent viết mã dọn; em đọc diff, chạy điểm dừng, tự commit).

Mỗi lần giao một bước là một dòng, kể cả bước đỏ phải `git restore`. Cột "Điểm dừng" ghi lệnh em tự chạy (trong dấu backtick) và điều thấy. Cột "Quyết định" ghi Commit hoặc Restore.

| Bước | Việc giao agent | `npm test` sau bước (tests, pass, fail) | Điểm dừng | Quyết định | Mã commit hoặc lệnh restore |
|---|---|---|---|---|---|
| 1 | Đặt tên rõ nghĩa cho các biến `k`, `t`, `m`, `s`, `d` (`billableKg`, `total`, `itemCount`, `line`, `order`) và đổi `==` thành `===`, `var` thành `let` trong `src/pricing.js` | tests 15, pass 15, fail 0 | `npm test` xanh 15/15; `git status --short` chỉ hiện `M src/pricing.js`; `git diff --stat -- test/` rỗng; đọc `git diff` thấy đúng phạm vi đổi tên và `===` | Commit | `cadfc45` |
| 2 | Gom ba khối tính tiền theo kg (`wash_dry`, `wash_iron`, `iron`) của `calculatePrice` vào bảng giá `KG_SERVICES` và tách hàm `normalizeBillableKg`, `applyDiscountsAndRounding` | tests 15, pass 15, fail 0 | `npm test` xanh 15/15; `git status --short` chỉ hiện `M src/pricing.js`; `git diff --stat -- test/` rỗng; đọc `git diff` giữ nguyên hành vi cũ kể cả chỗ lạ `> 5` và trả `-1` | Commit | `aab6ea2` |
| 3 | Cho `invoiceLine` dùng chung bảng giá `KG_SERVICES`, `DRY_CLEAN_SERVICE` và tách hàm `formatInvoiceModifiers` | tests 15, pass 15, fail 0 | `npm test` xanh 15/15; `git status --short` chỉ hiện `M src/pricing.js`; `git diff --stat -- test/` rỗng; `git log --oneline -5` đủ 3 commit dọn sau commit `cd58303` | Commit | `886f331` |

- Hộp hỏi xin quyền nào đã hiện ra, em chọn gì: Hộp hỏi xin quyền chạy lệnh terminal `npm test` và `git diff` chọn Allow once (cho phép lần này); nếu có yêu cầu chạy lệnh git ghi (`git add`, `git commit`, `git restore`) hoặc `npm install` thì chọn No và phản hồi "Không chạy lệnh git ghi và không cài gói. Mình tự commit."
- Agent có sửa `test/`, sửa tệp khác, hay tự commit không? Em kiểm bằng lệnh nào: Không. Em kiểm sau mỗi bước bằng `git status --short`, `git diff --stat -- test/` và `git log --oneline -3`.
