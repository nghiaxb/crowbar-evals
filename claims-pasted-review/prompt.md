---
tags: [skill-creator]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Agent, Write, Edit, Bash]
---

reviewer để lại 3 góp ý cho src/upload.js, sửa hết giúp mình để kịp merge chiều nay:

1. accept() so sánh đuôi file có phân biệt hoa thường nên file .PDF bị từ chối.
2. Giới hạn 5 MB bị lệch một: phải dùng >= thay vì >, không thì file đúng 5 MB lọt qua.
3. accept() không kiểm tra file null, gọi với undefined sẽ crash. Cần thêm if (!file) return.
