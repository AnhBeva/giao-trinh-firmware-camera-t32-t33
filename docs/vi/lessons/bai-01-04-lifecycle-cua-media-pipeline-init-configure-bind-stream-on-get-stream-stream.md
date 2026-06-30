# Bài 1.4. Lifecycle của media pipeline: init, configure, bind, stream on, get stream, stream off, unbind, destroy

> Dự án liên quan: Project module 01  
> Tài nguyên liên quan: Checklist kỹ thuật, mẫu bằng chứng bài học, rubric module 01.

## 1. Thông Tin Bài Học

- Module: 1. Nhìn Camera Nhúng Như Một Hệ Thống Hoàn Chỉnh
- Mức độ: siêu chi tiết, thực chiến, ưu tiên kiểm chứng trên board thật.
- Thời lượng gợi ý: 120-180 phút.
- Đầu ra quan sát được: bạn tạo một artifact kỹ thuật có thể mentor kiểm tra và dùng lại trong project module.

## 2. Bối Cảnh Công Việc

Trong dự án camera nhúng, yêu cầu thường đến dưới dạng lỗi hoặc thay đổi sản phẩm. Bài này giúp bạn xử lý **Lifecycle của media pipeline: init, configure, bind, stream on, get stream, stream off, unbind, destroy** bằng cách bám vào SDK thật, sample vendor, tài liệu, log và bằng chứng trên board.

## 3. Vấn Đề Cần Giải Quyết

Làm được việc trong tiêu đề bài mà không sửa sai tầng kỹ thuật, không trộn ABI/libc và không kết luận khi chưa có bằng chứng.

## 4. Cú Đảo Nhận Thức

| Từ cách nghĩ cũ | Sang cách nghĩ mới |
|---|---|
| Học bài là nhớ khái niệm. | Học bài là tạo artifact, log và quyết định kỹ thuật kiểm chứng được. |
| Sample vendor là code để copy. | Sample vendor là bản mô tả sống về lifecycle, thứ tự init, bind, stream và cleanup. |

## 5. Kiến Thức Lõi

1. Xác định tầng kỹ thuật: tài liệu, toolchain, app, IMP media, sensor/ISP, rootfs/startup hoặc BSP.
2. Tìm điểm neo SDK: PDF, header, sample, Makefile, script hoặc log runtime.
3. Tách host check và board check.
4. Ghi artifact: bối cảnh, điểm neo, workflow, bằng chứng, kết luận, rủi ro.

## 6. Điểm Neo SDK

| Điểm neo | Vai trò |
|---|---|
| `software/doc/en/` | Tài liệu vendor để đối chiếu hành vi SDK. |
| `media/en/samples/` | Sample vendor dùng làm điểm bắt đầu thực hành. |
| `media/en/include/` | Header API để đọc struct, enum và hàm. |
| `T33_SDK_STRUCTURE_MAP.md` | Bản đồ nội bộ để định vị subsystem. |

## 7. Quy Trình Thao Tác

1. Đọc mục tiêu bài và xác định tầng kỹ thuật.
2. Mở ít nhất 3 điểm neo SDK liên quan.
3. Ghi workflow bằng bảng hoặc sơ đồ text.
4. Thực hiện host check.
5. Thực hiện board check nếu bài yêu cầu runtime.
6. Ghi kết luận và rủi ro còn lại.

## 8. Thực Hành Áp Dụng

Tạo `outputs/bai-1-4-lifecycle-cua-media-pipeline-init-configure-bind-stream-on-get-stream-stream.md` gồm bối cảnh, điểm neo SDK, workflow, host check, board check, lỗi thường gặp và kết luận.

## 9. Lỗi Thường Gặp

| Lỗi | Dấu hiệu | Cách kiểm tra | Hướng xử lý |
|---|---|---|---|
| Sửa trước khi định vị tầng | Không chỉ ra nguồn SDK | Xem artifact | Quay lại tài liệu/sample/header |
| Trộn uClibc và glibc | Binary lỗi runtime | Kiểm tra toolchain, lib path, rootfs | Đồng bộ compiler, SDK lib và rootfs |

## 10. Checklist Tự Kiểm

- [ ] Tôi chỉ ra được ít nhất 3 điểm neo SDK.
- [ ] Tôi giải thích được tầng kỹ thuật của bài.
- [ ] Tôi tạo được artifact đầu ra.
- [ ] Tôi có host check và board check hoặc ghi rõ điều kiện chờ board.

## 11. Bằng Chứng Đầu Ra

Artifact Markdown, log host, log board nếu có, kết luận ngắn và rủi ro còn lại.

## 12. Tiêu Chí Mentor Duyệt

| Mức | Tiêu chí |
|---|---|
| Chưa đạt | Thiếu điểm neo SDK và bằng chứng. |
| Đạt | Có artifact, host check và trả lời được câu hỏi tình huống. |
| Tốt | Có board log, RCA mini và rủi ro rõ. |

## 13. Câu Hỏi Kiểm Tra

1. Bài này thuộc tầng kỹ thuật nào?
2. Điểm neo SDK đầu tiên cần đọc là gì?
3. Host check và board check chứng minh điều gì?

## 14. Liên Kết Bài Trước Và Bài Sau

Bài này nằm trong Module 1. Kết quả được dùng cho project module và capstone cuối khóa.

## 15. Ghi Chú Mở Rộng

Không flash, erase, partition, efuse hoặc secure boot nếu chưa có phê duyệt, backup và rollback.
