# Bản Đồ Giáo Trình

| Bài | Link |
|---|---|
| 1.1 | [Camera nhúng khác gì một ứng dụng Linux thông thường](./lessons/bai-01-01-camera-nhung-khac-gi-mot-ung-dung-linux-thong-thuong.md) |
| 1.2 | [Đường đi dữ liệu từ ánh sáng đến stream, snapshot, file, mạng và cloud](./lessons/bai-01-02-duong-di-du-lieu-tu-anh-sang-den-stream-snapshot-file-mang-va-cloud.md) |
| 1.3 | [Các tầng kỹ thuật: phần cứng, bootloader, kernel, driver, ISP, IMP, app, network](./lessons/bai-01-03-cac-tang-ky-thuat-phan-cung-bootloader-kernel-driver-isp-imp-app-network.md) |
| 1.4 | [Lifecycle của media pipeline: init, configure, bind, stream on, get stream, stream off, unbind, destroy](./lessons/bai-01-04-lifecycle-cua-media-pipeline-init-configure-bind-stream-on-get-stream-stream.md) |
| 1.5 | [Ranh giới giữa sửa app, sửa rootfs/system và sửa BSP/kernel](./lessons/bai-01-05-ranh-gioi-giua-sua-app-sua-rootfs-system-va-sua-bsp-kernel.md) |
| 1.6 | [Bản đồ lỗi thường gặp và cách đặt giả thuyết debug theo tầng](./lessons/bai-01-06-ban-do-loi-thuong-gap-va-cach-dat-gia-thuyet-debug-theo-tang.md) |
| 2.1 | [Cấu trúc gói giao hàng Tassadar-T32╱T33-2.1.0.0-20260203](./lessons/bai-02-01-cau-truc-goi-giao-hang-tassadar-t32-t33-2-1-0-0-20260203.md) |
| 2.2 | [Cách đọc tài liệu SDK: Using Guide, Media Reference, ISP Reference, BSP Guide, Debugging Guide, FAQ](./lessons/bai-02-02-cach-doc-tai-lieu-sdk-using-guide-media-reference-isp-reference-bsp-guide-de.md) |
| 2.3 | [Cách tìm header, thư viện và API liên quan trong media/en/include và media/en/lib](./lessons/bai-02-03-cach-tim-header-thu-vien-va-api-lien-quan-trong-media-en-include-va-media-en.md) |
| 2.4 | [Cách chọn sample đúng: encoder, framesource, isp, osd, audio, ivs, Atlas, Zeratul, sysutils](./lessons/bai-02-04-cach-chon-sample-dung-encoder-framesource-isp-osd-audio-ivs-atlas-zeratul-sy.md) |
| 2.5 | [Cách đọc Makefile, Makefile.param, macro build và option trong sample vendor](./lessons/bai-02-05-cach-doc-makefile-makefile-param-macro-build-va-option-trong-sample-vendor.md) |
| 2.6 | [Cách lập bản đồ câu hỏi kỹ thuật: câu hỏi nào đọc PDF, câu hỏi nào đọc header, câu hỏi nào đọc sample](./lessons/bai-02-06-cach-lap-ban-do-cau-hoi-ky-thuat-cau-hoi-nao-doc-pdf-cau-hoi-nao-doc-header.md) |
| 3.1 | [Cross-compile cho MIPS: host, target, compiler prefix và sysroot](./lessons/bai-03-01-cross-compile-cho-mips-host-target-compiler-prefix-va-sysroot.md) |
| 3.2 | [Phân biệt glibc và uClibc trong toolchain, SDK lib và rootfs](./lessons/bai-03-02-phan-biet-glibc-va-uclibc-trong-toolchain-sdk-lib-va-rootfs.md) |
| 3.3 | [Cài đặt và kiểm tra toolchain mips-gcc540-uclibc hoặc mips-gcc540-glibc](./lessons/bai-03-03-cai-dat-va-kiem-tra-toolchain-mips-gcc540-uclibc-hoac-mips-gcc540-glibc.md) |
| 3.4 | [Build sample vendor đầu tiên và đọc lỗi compile/link phổ biến](./lessons/bai-03-04-build-sample-vendor-dau-tien-va-doc-loi-compile-link-pho-bien.md) |
| 3.5 | [Kiểm tra binary target bằng file, dependency, symbol và runtime path](./lessons/bai-03-05-kiem-tra-binary-target-bang-file-dependency-symbol-va-runtime-path.md) |
| 3.6 | [Deploy app lên board qua phương thức phù hợp: scp, tftp, adb/USB/RNDIS hoặc copy vào image](./lessons/bai-03-06-deploy-app-len-board-qua-phuong-thuc-phu-hop-scp-tftp-adb-usb-rndis-hoac-cop.md) |
| 3.7 | [Smoke test trên board: chạy app, lấy log, xác nhận output, dừng app an toàn](./lessons/bai-03-07-smoke-test-tren-board-chay-app-lay-log-xac-nhan-output-dung-app-an-toan.md) |
| 4.1 | [Đọc sample-Encoder-video.c như một bản thiết kế pipeline](./lessons/bai-04-01-doc-sample-encoder-video-c-nhu-mot-ban-thiet-ke-pipeline.md) |
| 4.2 | [sample_system_init(): ISP open, sensor add/enable, IMP system init, tuning, FPS](./lessons/bai-04-02-sample-system-init-isp-open-sensor-add-enable-imp-system-init-tuning-fps.md) |
| 4.3 | [FrameSource: channel, attr, resolution, pixel format, crop/scaler và stream on/off](./lessons/bai-04-03-framesource-channel-attr-resolution-pixel-format-crop-scaler-va-stream-on-of.md) |
| 4.4 | [Encoder group/channel: codec, profile, bitrate mode, GOP, frame rate, buffer](./lessons/bai-04-04-encoder-group-channel-codec-profile-bitrate-mode-gop-frame-rate-buffer.md) |
| 4.5 | [IMP_System_Bind() và rủi ro khi bind sai group/channel hoặc sai thứ tự](./lessons/bai-04-05-imp-system-bind-va-rui-ro-khi-bind-sai-group-channel-hoac-sai-thu-tu.md) |
| 4.6 | [Thread lấy stream, ghi file, xử lý vòng đời stream và tránh leak tài nguyên](./lessons/bai-04-06-thread-lay-stream-ghi-file-xu-ly-vong-doi-stream-va-tranh-leak-tai-nguyen.md) |
| 4.7 | [Teardown đúng thứ tự: stop, unbind, destroy channel/group, exit FrameSource, exit System/ISP](./lessons/bai-04-07-teardown-dung-thu-tu-stop-unbind-destroy-channel-group-exit-framesource-exit.md) |
| 4.8 | [Tách sample thành app có cấu trúc: config, init, runtime loop, signal handling, cleanup](./lessons/bai-04-08-tach-sample-thanh-app-co-cau-truc-config-init-runtime-loop-signal-handling-c.md) |
| 5.1 | [Sensor mode: resolution, FPS, interface, lane, clock, exposure, gain, WDR/HDR, IR mode](./lessons/bai-05-01-sensor-mode-resolution-fps-interface-lane-clock-exposure-gain-wdr-hdr-ir-mod.md) |
| 5.2 | [Sensor driver và quan hệ với ISP, FrameSource, kernel driver và device tree/config](./lessons/bai-05-02-sensor-driver-va-quan-he-voi-isp-framesource-kernel-driver-va-device-tree-co.md) |
| 5.3 | [Quy trình kiểm tra sensor được nhận: boot log, I2C, module, ISP open, frame output](./lessons/bai-05-03-quy-trinh-kiem-tra-sensor-duoc-nhan-boot-log-i2c-module-isp-open-frame-outpu.md) |
| 5.4 | [ISP tuning cơ bản: brightness, contrast, saturation, sharpness, exposure, white balance](./lessons/bai-05-04-isp-tuning-co-ban-brightness-contrast-saturation-sharpness-exposure-white-ba.md) |
| 5.5 | [Day/night, IR-cut, AutoIR và các lỗi thực tế: tối hình, sai màu, nhiễu, nhấp nháy](./lessons/bai-05-05-day-night-ir-cut-autoir-va-cac-loi-thuc-te-toi-hinh-sai-mau-nhieu-nhap-nhay.md) |
| 5.6 | [Thay đổi FPS/resolution an toàn và tác động đến FrameSource, Encoder, bitrate, AI](./lessons/bai-05-06-thay-doi-fps-resolution-an-toan-va-tac-dong-den-framesource-encoder-bitrate.md) |
| 5.7 | [Checklist đánh giá hình ảnh trước khi kết luận lỗi app hoặc encoder](./lessons/bai-05-07-checklist-danh-gia-hinh-anh-truoc-khi-ket-luan-loi-app-hoac-encoder.md) |
| 6.1 | [H.264, H.265, JPEG và tiêu chí chọn theo sản phẩm](./lessons/bai-06-01-h-264-h-265-jpeg-va-tieu-chi-chon-theo-san-pham.md) |
| 6.2 | [Bitrate control: CBR, VBR, smart encoding, GOP, profile và latency](./lessons/bai-06-02-bitrate-control-cbr-vbr-smart-encoding-gop-profile-va-latency.md) |
| 6.3 | [Đổi resolution, FPS, bitrate khi runtime và rủi ro mất frame hoặc treo pipeline](./lessons/bai-06-03-doi-resolution-fps-bitrate-khi-runtime-va-rui-ro-mat-frame-hoac-treo-pipelin.md) |
| 6.4 | [Snapshot JPEG: channel riêng, oneshot, buffer và lưu file](./lessons/bai-06-04-snapshot-jpeg-channel-rieng-oneshot-buffer-va-luu-file.md) |
| 6.5 | [ROI và ưu tiên vùng ảnh trong encoding](./lessons/bai-06-05-roi-va-uu-tien-vung-anh-trong-encoding.md) |
| 6.6 | [Ghi file stream để phân tích bằng tool host và kiểm tra frame/bitrate thực tế](./lessons/bai-06-06-ghi-file-stream-de-phan-tich-bang-tool-host-va-kiem-tra-frame-bitrate-thuc-t.md) |
| 6.7 | [Thiết kế API cấu hình stream cho app sản phẩm: config file, command line hoặc IPC](./lessons/bai-06-07-thiet-ke-api-cau-hinh-stream-cho-app-san-pham-config-file-command-line-hoac.md) |
| 7.1 | [OSD cơ bản: text, time, logo, bitmap, region, layer, alpha và tọa độ](./lessons/bai-07-01-osd-co-ban-text-time-logo-bitmap-region-layer-alpha-va-toa-do.md) |
| 7.2 | [ISP OSD so với IMP OSD: khi nào dùng loại nào và ảnh hưởng hiệu năng](./lessons/bai-07-02-isp-osd-so-voi-imp-osd-khi-nao-dung-loai-nao-va-anh-huong-hieu-nang.md) |
| 7.3 | [Audio input/output: AI, AO, DMIC, sample rate, channel, PCM, G711, AEC](./lessons/bai-07-03-audio-input-output-ai-ao-dmic-sample-rate-channel-pcm-g711-aec.md) |
| 7.4 | [IVS motion sample: lấy frame, tạo channel, process, get result, release result](./lessons/bai-07-04-ivs-motion-sample-lay-frame-tao-channel-process-get-result-release-result.md) |
| 7.5 | [Gói thuật toán AI T32/T33: motion tracker, face, object, plate, cry, firework, passenger flow](./lessons/bai-07-05-goi-thuat-toan-ai-t32-t33-motion-tracker-face-object-plate-cry-firework-pass.md) |
| 7.6 | [Luồng metadata: phát hiện, timestamp, bounding box, confidence, event, storage, network](./lessons/bai-07-06-luong-metadata-phat-hien-timestamp-bounding-box-confidence-event-storage-net.md) |
| 7.7 | [Vẽ kết quả AI lên OSD và đồng bộ frame/metadata](./lessons/bai-07-07-ve-ket-qua-ai-len-osd-va-dong-bo-frame-metadata.md) |
| 7.8 | [Quản lý tài nguyên khi thêm AI: CPU, memory, buffer, latency, thermal và ưu tiên realtime](./lessons/bai-07-08-quan-ly-tai-nguyen-khi-them-ai-cpu-memory-buffer-latency-thermal-va-uu-tien.md) |
| 8.1 | [BSP gồm gì: bootloader, kernel, driver, rootfs, system, config, recovery, tools](./lessons/bai-08-01-bsp-gom-gi-bootloader-kernel-driver-rootfs-system-config-recovery-tools.md) |
| 8.2 | [Build firmware Zeratul: boot, tag, uImage, rootfs, system, recovery, config và offset flash](./lessons/bai-08-02-build-firmware-zeratul-boot-tag-uimage-rootfs-system-recovery-config-va-offs.md) |
| 8.3 | [Rootfs runtime: /etc/inittab, /etc/init.d/rcS, PATH, LD_LIBRARY_PATH, mount /system, mount /config](./lessons/bai-08-03-rootfs-runtime-etc-inittab-etc-init-d-rcs-path-ld-library-path-mount-system.md) |
| 8.4 | [Đưa app vào /system/bin, thư viện vào /system/lib hoặc /usr/lib, config vào /config](./lessons/bai-08-04-dua-app-vao-system-bin-thu-vien-vao-system-lib-hoac-usr-lib-config-vao-confi.md) |
| 8.5 | [Thiết kế startup script: chạy app, restart policy, log, pid file, stop/restart thủ công](./lessons/bai-08-05-thiet-ke-startup-script-chay-app-restart-policy-log-pid-file-stop-restart-th.md) |
| 8.6 | [Phân biệt update app, update rootfs/system và flash full firmware](./lessons/bai-08-06-phan-biet-update-app-update-rootfs-system-va-flash-full-firmware.md) |
| 8.7 | [Nguyên tắc an toàn khi flash, backup, rollback, không đụng efuse/secure boot khi chưa có phê duyệt](./lessons/bai-08-07-nguyen-tac-an-toan-khi-flash-backup-rollback-khong-dung-efuse-secure-boot-kh.md) |
| 8.8 | [Tạo gói firmware/release nội bộ kèm version, checksum, changelog và hướng dẫn nạp](./lessons/bai-08-08-tao-goi-firmware-release-noi-bo-kem-version-checksum-changelog-va-huong-dan.md) |
| 9.1 | [Debug boot và kernel: UART log, bootargs, mount rootfs, driver probe, device node](./lessons/bai-09-01-debug-boot-va-kernel-uart-log-bootargs-mount-rootfs-driver-probe-device-node.md) |
| 9.2 | [Debug toolchain/runtime: binary sai kiến trúc, thiếu thư viện, sai libc, thiếu symbol](./lessons/bai-09-02-debug-toolchain-runtime-binary-sai-kien-truc-thieu-thu-vien-sai-libc-thieu-s.md) |
| 9.3 | [Debug sensor/ISP: sensor không nhận, không có frame, sai mode, sai màu, tối hình](./lessons/bai-09-03-debug-sensor-isp-sensor-khong-nhan-khong-co-frame-sai-mode-sai-mau-toi-hinh.md) |
| 9.4 | [Debug IMP bind và FrameSource: create channel lỗi, bind lỗi, stream on lỗi, buffer lỗi](./lessons/bai-09-04-debug-imp-bind-va-framesource-create-channel-loi-bind-loi-stream-on-loi-buff.md) |
| 9.5 | [Debug encoder: không ra stream, bitrate sai, file lỗi, frame drop, latency cao](./lessons/bai-09-05-debug-encoder-khong-ra-stream-bitrate-sai-file-loi-frame-drop-latency-cao.md) |
| 9.6 | [Debug OSD/audio/AI: lệch tọa độ, mất sync, AEC lỗi, AI chậm, metadata sai timestamp](./lessons/bai-09-06-debug-osd-audio-ai-lech-toa-do-mat-sync-aec-loi-ai-cham-metadata-sai-timesta.md) |
| 9.7 | [Debug tài nguyên hệ thống: memory, CPU, file descriptor, thread, storage, network](./lessons/bai-09-07-debug-tai-nguyen-he-thong-memory-cpu-file-descriptor-thread-storage-network.md) |
| 9.8 | [Viết báo cáo lỗi kỹ thuật: hiện tượng, môi trường, bước tái hiện, log, giả thuyết, kết luận, fix, test lại](./lessons/bai-09-08-viet-bao-cao-loi-ky-thuat-hien-tuong-moi-truong-buoc-tai-hien-log-gia-thuyet.md) |
| 10.1 | [Quy trình nhận yêu cầu tính năng camera và phân rã thành tác động lên pipeline](./lessons/bai-10-01-quy-trinh-nhan-yeu-cau-tinh-nang-camera-va-phan-ra-thanh-tac-dong-len-pipeli.md) |
| 10.2 | [Thiết kế cấu hình sản phẩm: sensor profile, stream profile, OSD profile, AI profile, network profile](./lessons/bai-10-02-thiet-ke-cau-hinh-san-pham-sensor-profile-stream-profile-osd-profile-ai-prof.md) |
| 10.3 | [Quản lý source code app tách khỏi vendor SDK, tránh sửa trực tiếp file SDK khi không cần](./lessons/bai-10-03-quan-ly-source-code-app-tach-khoi-vendor-sdk-tranh-sua-truc-tiep-file-sdk-kh.md) |
| 10.4 | [Chuẩn commit, branch, changelog, build artifact và versioning nội bộ](./lessons/bai-10-04-chuan-commit-branch-changelog-build-artifact-va-versioning-noi-bo.md) |
| 10.5 | [Test plan tối thiểu: cold boot, long run, stream stability, snapshot, OSD, audio, AI, network, reboot](./lessons/bai-10-05-test-plan-toi-thieu-cold-boot-long-run-stream-stability-snapshot-osd-audio-a.md) |
| 10.6 | [Tài liệu kỹ thuật bắt buộc: build guide, run guide, debug guide, release note, known issues](./lessons/bai-10-06-tai-lieu-ky-thuat-bat-buoc-build-guide-run-guide-debug-guide-release-note-kn.md) |
| 10.7 | [Cách bàn giao cho người khác tiếp tục: sơ đồ, checklist, log mẫu, quyết định kỹ thuật, rủi ro còn lại](./lessons/bai-10-07-cach-ban-giao-cho-nguoi-khac-tiep-tuc-so-do-checklist-log-mau-quyet-dinh-ky.md) |
| 11.1 | [Chọn bài toán sản phẩm tối thiểu và xác định tiêu chí pass/fail](./lessons/bai-11-01-chon-bai-toan-san-pham-toi-thieu-va-xac-dinh-tieu-chi-pass-fail.md) |
| 11.2 | [Tạo app từ sample vendor với cấu trúc có thể bảo trì](./lessons/bai-11-02-tao-app-tu-sample-vendor-voi-cau-truc-co-the-bao-tri.md) |
| 11.3 | [Thêm cấu hình video: resolution, FPS, codec, bitrate, GOP, snapshot](./lessons/bai-11-03-them-cau-hinh-video-resolution-fps-codec-bitrate-gop-snapshot.md) |
| 11.4 | [Thêm OSD hoặc AI/IVS event ở mức demo sản phẩm](./lessons/bai-11-04-them-osd-hoac-ai-ivs-event-o-muc-demo-san-pham.md) |
| 11.5 | [Tích hợp app vào rootfs/system/startup và tạo gói chạy thử](./lessons/bai-11-05-tich-hop-app-vao-rootfs-system-startup-va-tao-goi-chay-thu.md) |
| 11.6 | [Bàn giao capstone: source, binary, firmware/gói deploy, log, test report, known issues, rollback note](./lessons/bai-11-06-ban-giao-capstone-source-binary-firmware-goi-deploy-log-test-report-known-is.md) |
