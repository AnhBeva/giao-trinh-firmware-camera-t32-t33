/// <reference types="node" />
import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";
const brandLogo = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23D95C41" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h12a4 4 0 0 1 0 8H4z"/><path d="M16 10l4-2v8l-4-2"/><path d="M7 12h3"/></svg>';
const nav = [
  {
    "text": "Tổng quan",
    "link": "/vi/"
  },
  {
    "text": "Bản đồ",
    "link": "/vi/ban-do-giao-trinh/"
  },
  {
    "text": "Module",
    "link": "/vi/modules/module-01/"
  },
  {
    "text": "Bài học",
    "link": "/vi/lessons/bai-01-01-camera-nhung-khac-gi-mot-ung-dung-linux-thong-thuong/"
  },
  {
    "text": "Dự án",
    "link": "/vi/projects/project-module-01/"
  },
  {
    "text": "Tài nguyên",
    "link": "/vi/resources/checklist-ky-thuat/"
  },
  {
    "text": "Capstone",
    "link": "/vi/capstone/capstone-brief/"
  }
];
const sidebar = {
  "/vi/lessons/": [
    {
      "text": "Module 1. Nhìn Camera Nhúng Như Một Hệ Thống Hoàn Chỉnh",
      "collapsed": false,
      "items": [
        {
          "text": "1.1. Camera nhúng khác gì một ứng dụng Linux thông thường",
          "link": "/vi/lessons/bai-01-01-camera-nhung-khac-gi-mot-ung-dung-linux-thong-thuong/"
        },
        {
          "text": "1.2. Đường đi dữ liệu từ ánh sáng đến stream, snapshot, file, mạng và cloud",
          "link": "/vi/lessons/bai-01-02-duong-di-du-lieu-tu-anh-sang-den-stream-snapshot-file-mang-va-cloud/"
        },
        {
          "text": "1.3. Các tầng kỹ thuật: phần cứng, bootloader, kernel, driver, ISP, IMP, app, network",
          "link": "/vi/lessons/bai-01-03-cac-tang-ky-thuat-phan-cung-bootloader-kernel-driver-isp-imp-app-network/"
        },
        {
          "text": "1.4. Lifecycle của media pipeline: init, configure, bind, stream on, get stream, stream off, unbind, destroy",
          "link": "/vi/lessons/bai-01-04-lifecycle-cua-media-pipeline-init-configure-bind-stream-on-get-stream-stream/"
        },
        {
          "text": "1.5. Ranh giới giữa sửa app, sửa rootfs/system và sửa BSP/kernel",
          "link": "/vi/lessons/bai-01-05-ranh-gioi-giua-sua-app-sua-rootfs-system-va-sua-bsp-kernel/"
        },
        {
          "text": "1.6. Bản đồ lỗi thường gặp và cách đặt giả thuyết debug theo tầng",
          "link": "/vi/lessons/bai-01-06-ban-do-loi-thuong-gap-va-cach-dat-gia-thuyet-debug-theo-tang/"
        }
      ]
    },
    {
      "text": "Module 2. Đọc SDK T32/T33 Không Bị Lạc",
      "collapsed": false,
      "items": [
        {
          "text": "2.1. Cấu trúc gói giao hàng Tassadar-T32╱T33-2.1.0.0-20260203",
          "link": "/vi/lessons/bai-02-01-cau-truc-goi-giao-hang-tassadar-t32-t33-2-1-0-0-20260203/"
        },
        {
          "text": "2.2. Cách đọc tài liệu SDK: Using Guide, Media Reference, ISP Reference, BSP Guide, Debugging Guide, FAQ",
          "link": "/vi/lessons/bai-02-02-cach-doc-tai-lieu-sdk-using-guide-media-reference-isp-reference-bsp-guide-de/"
        },
        {
          "text": "2.3. Cách tìm header, thư viện và API liên quan trong media/en/include và media/en/lib",
          "link": "/vi/lessons/bai-02-03-cach-tim-header-thu-vien-va-api-lien-quan-trong-media-en-include-va-media-en/"
        },
        {
          "text": "2.4. Cách chọn sample đúng: encoder, framesource, isp, osd, audio, ivs, Atlas, Zeratul, sysutils",
          "link": "/vi/lessons/bai-02-04-cach-chon-sample-dung-encoder-framesource-isp-osd-audio-ivs-atlas-zeratul-sy/"
        },
        {
          "text": "2.5. Cách đọc Makefile, Makefile.param, macro build và option trong sample vendor",
          "link": "/vi/lessons/bai-02-05-cach-doc-makefile-makefile-param-macro-build-va-option-trong-sample-vendor/"
        },
        {
          "text": "2.6. Cách lập bản đồ câu hỏi kỹ thuật: câu hỏi nào đọc PDF, câu hỏi nào đọc header, câu hỏi nào đọc sample",
          "link": "/vi/lessons/bai-02-06-cach-lap-ban-do-cau-hoi-ky-thuat-cau-hoi-nao-doc-pdf-cau-hoi-nao-doc-header/"
        }
      ]
    },
    {
      "text": "Module 3. Dựng Môi Trường Build Và Runtime Đúng ABI",
      "collapsed": true,
      "items": [
        {
          "text": "3.1. Cross-compile cho MIPS: host, target, compiler prefix và sysroot",
          "link": "/vi/lessons/bai-03-01-cross-compile-cho-mips-host-target-compiler-prefix-va-sysroot/"
        },
        {
          "text": "3.2. Phân biệt glibc và uClibc trong toolchain, SDK lib và rootfs",
          "link": "/vi/lessons/bai-03-02-phan-biet-glibc-va-uclibc-trong-toolchain-sdk-lib-va-rootfs/"
        },
        {
          "text": "3.3. Cài đặt và kiểm tra toolchain mips-gcc540-uclibc hoặc mips-gcc540-glibc",
          "link": "/vi/lessons/bai-03-03-cai-dat-va-kiem-tra-toolchain-mips-gcc540-uclibc-hoac-mips-gcc540-glibc/"
        },
        {
          "text": "3.4. Build sample vendor đầu tiên và đọc lỗi compile/link phổ biến",
          "link": "/vi/lessons/bai-03-04-build-sample-vendor-dau-tien-va-doc-loi-compile-link-pho-bien/"
        },
        {
          "text": "3.5. Kiểm tra binary target bằng file, dependency, symbol và runtime path",
          "link": "/vi/lessons/bai-03-05-kiem-tra-binary-target-bang-file-dependency-symbol-va-runtime-path/"
        },
        {
          "text": "3.6. Deploy app lên board qua phương thức phù hợp: scp, tftp, adb/USB/RNDIS hoặc copy vào image",
          "link": "/vi/lessons/bai-03-06-deploy-app-len-board-qua-phuong-thuc-phu-hop-scp-tftp-adb-usb-rndis-hoac-cop/"
        },
        {
          "text": "3.7. Smoke test trên board: chạy app, lấy log, xác nhận output, dừng app an toàn",
          "link": "/vi/lessons/bai-03-07-smoke-test-tren-board-chay-app-lay-log-xac-nhan-output-dung-app-an-toan/"
        }
      ]
    },
    {
      "text": "Module 4. Làm Chủ IMP Media Pipeline Cốt Lõi",
      "collapsed": true,
      "items": [
        {
          "text": "4.1. Đọc sample-Encoder-video.c như một bản thiết kế pipeline",
          "link": "/vi/lessons/bai-04-01-doc-sample-encoder-video-c-nhu-mot-ban-thiet-ke-pipeline/"
        },
        {
          "text": "4.2. sample_system_init(): ISP open, sensor add/enable, IMP system init, tuning, FPS",
          "link": "/vi/lessons/bai-04-02-sample-system-init-isp-open-sensor-add-enable-imp-system-init-tuning-fps/"
        },
        {
          "text": "4.3. FrameSource: channel, attr, resolution, pixel format, crop/scaler và stream on/off",
          "link": "/vi/lessons/bai-04-03-framesource-channel-attr-resolution-pixel-format-crop-scaler-va-stream-on-of/"
        },
        {
          "text": "4.4. Encoder group/channel: codec, profile, bitrate mode, GOP, frame rate, buffer",
          "link": "/vi/lessons/bai-04-04-encoder-group-channel-codec-profile-bitrate-mode-gop-frame-rate-buffer/"
        },
        {
          "text": "4.5. IMP_System_Bind() và rủi ro khi bind sai group/channel hoặc sai thứ tự",
          "link": "/vi/lessons/bai-04-05-imp-system-bind-va-rui-ro-khi-bind-sai-group-channel-hoac-sai-thu-tu/"
        },
        {
          "text": "4.6. Thread lấy stream, ghi file, xử lý vòng đời stream và tránh leak tài nguyên",
          "link": "/vi/lessons/bai-04-06-thread-lay-stream-ghi-file-xu-ly-vong-doi-stream-va-tranh-leak-tai-nguyen/"
        },
        {
          "text": "4.7. Teardown đúng thứ tự: stop, unbind, destroy channel/group, exit FrameSource, exit System/ISP",
          "link": "/vi/lessons/bai-04-07-teardown-dung-thu-tu-stop-unbind-destroy-channel-group-exit-framesource-exit/"
        },
        {
          "text": "4.8. Tách sample thành app có cấu trúc: config, init, runtime loop, signal handling, cleanup",
          "link": "/vi/lessons/bai-04-08-tach-sample-thanh-app-co-cau-truc-config-init-runtime-loop-signal-handling-c/"
        }
      ]
    },
    {
      "text": "Module 5. Sensor, ISP Và Chất Lượng Hình Ảnh",
      "collapsed": true,
      "items": [
        {
          "text": "5.1. Sensor mode: resolution, FPS, interface, lane, clock, exposure, gain, WDR/HDR, IR mode",
          "link": "/vi/lessons/bai-05-01-sensor-mode-resolution-fps-interface-lane-clock-exposure-gain-wdr-hdr-ir-mod/"
        },
        {
          "text": "5.2. Sensor driver và quan hệ với ISP, FrameSource, kernel driver và device tree/config",
          "link": "/vi/lessons/bai-05-02-sensor-driver-va-quan-he-voi-isp-framesource-kernel-driver-va-device-tree-co/"
        },
        {
          "text": "5.3. Quy trình kiểm tra sensor được nhận: boot log, I2C, module, ISP open, frame output",
          "link": "/vi/lessons/bai-05-03-quy-trinh-kiem-tra-sensor-duoc-nhan-boot-log-i2c-module-isp-open-frame-outpu/"
        },
        {
          "text": "5.4. ISP tuning cơ bản: brightness, contrast, saturation, sharpness, exposure, white balance",
          "link": "/vi/lessons/bai-05-04-isp-tuning-co-ban-brightness-contrast-saturation-sharpness-exposure-white-ba/"
        },
        {
          "text": "5.5. Day/night, IR-cut, AutoIR và các lỗi thực tế: tối hình, sai màu, nhiễu, nhấp nháy",
          "link": "/vi/lessons/bai-05-05-day-night-ir-cut-autoir-va-cac-loi-thuc-te-toi-hinh-sai-mau-nhieu-nhap-nhay/"
        },
        {
          "text": "5.6. Thay đổi FPS/resolution an toàn và tác động đến FrameSource, Encoder, bitrate, AI",
          "link": "/vi/lessons/bai-05-06-thay-doi-fps-resolution-an-toan-va-tac-dong-den-framesource-encoder-bitrate/"
        },
        {
          "text": "5.7. Checklist đánh giá hình ảnh trước khi kết luận lỗi app hoặc encoder",
          "link": "/vi/lessons/bai-05-07-checklist-danh-gia-hinh-anh-truoc-khi-ket-luan-loi-app-hoac-encoder/"
        }
      ]
    },
    {
      "text": "Module 6. Encoder, Bitrate, Snapshot Và Stream Output",
      "collapsed": true,
      "items": [
        {
          "text": "6.1. H.264, H.265, JPEG và tiêu chí chọn theo sản phẩm",
          "link": "/vi/lessons/bai-06-01-h-264-h-265-jpeg-va-tieu-chi-chon-theo-san-pham/"
        },
        {
          "text": "6.2. Bitrate control: CBR, VBR, smart encoding, GOP, profile và latency",
          "link": "/vi/lessons/bai-06-02-bitrate-control-cbr-vbr-smart-encoding-gop-profile-va-latency/"
        },
        {
          "text": "6.3. Đổi resolution, FPS, bitrate khi runtime và rủi ro mất frame hoặc treo pipeline",
          "link": "/vi/lessons/bai-06-03-doi-resolution-fps-bitrate-khi-runtime-va-rui-ro-mat-frame-hoac-treo-pipelin/"
        },
        {
          "text": "6.4. Snapshot JPEG: channel riêng, oneshot, buffer và lưu file",
          "link": "/vi/lessons/bai-06-04-snapshot-jpeg-channel-rieng-oneshot-buffer-va-luu-file/"
        },
        {
          "text": "6.5. ROI và ưu tiên vùng ảnh trong encoding",
          "link": "/vi/lessons/bai-06-05-roi-va-uu-tien-vung-anh-trong-encoding/"
        },
        {
          "text": "6.6. Ghi file stream để phân tích bằng tool host và kiểm tra frame/bitrate thực tế",
          "link": "/vi/lessons/bai-06-06-ghi-file-stream-de-phan-tich-bang-tool-host-va-kiem-tra-frame-bitrate-thuc-t/"
        },
        {
          "text": "6.7. Thiết kế API cấu hình stream cho app sản phẩm: config file, command line hoặc IPC",
          "link": "/vi/lessons/bai-06-07-thiet-ke-api-cau-hinh-stream-cho-app-san-pham-config-file-command-line-hoac/"
        }
      ]
    },
    {
      "text": "Module 7. OSD, Audio, IVS Và AI Metadata",
      "collapsed": true,
      "items": [
        {
          "text": "7.1. OSD cơ bản: text, time, logo, bitmap, region, layer, alpha và tọa độ",
          "link": "/vi/lessons/bai-07-01-osd-co-ban-text-time-logo-bitmap-region-layer-alpha-va-toa-do/"
        },
        {
          "text": "7.2. ISP OSD so với IMP OSD: khi nào dùng loại nào và ảnh hưởng hiệu năng",
          "link": "/vi/lessons/bai-07-02-isp-osd-so-voi-imp-osd-khi-nao-dung-loai-nao-va-anh-huong-hieu-nang/"
        },
        {
          "text": "7.3. Audio input/output: AI, AO, DMIC, sample rate, channel, PCM, G711, AEC",
          "link": "/vi/lessons/bai-07-03-audio-input-output-ai-ao-dmic-sample-rate-channel-pcm-g711-aec/"
        },
        {
          "text": "7.4. IVS motion sample: lấy frame, tạo channel, process, get result, release result",
          "link": "/vi/lessons/bai-07-04-ivs-motion-sample-lay-frame-tao-channel-process-get-result-release-result/"
        },
        {
          "text": "7.5. Gói thuật toán AI T32/T33: motion tracker, face, object, plate, cry, firework, passenger flow",
          "link": "/vi/lessons/bai-07-05-goi-thuat-toan-ai-t32-t33-motion-tracker-face-object-plate-cry-firework-pass/"
        },
        {
          "text": "7.6. Luồng metadata: phát hiện, timestamp, bounding box, confidence, event, storage, network",
          "link": "/vi/lessons/bai-07-06-luong-metadata-phat-hien-timestamp-bounding-box-confidence-event-storage-net/"
        },
        {
          "text": "7.7. Vẽ kết quả AI lên OSD và đồng bộ frame/metadata",
          "link": "/vi/lessons/bai-07-07-ve-ket-qua-ai-len-osd-va-dong-bo-frame-metadata/"
        },
        {
          "text": "7.8. Quản lý tài nguyên khi thêm AI: CPU, memory, buffer, latency, thermal và ưu tiên realtime",
          "link": "/vi/lessons/bai-07-08-quan-ly-tai-nguyen-khi-them-ai-cpu-memory-buffer-latency-thermal-va-uu-tien/"
        }
      ]
    },
    {
      "text": "Module 8. BSP, Rootfs, Startup Và Đóng Gói Firmware",
      "collapsed": true,
      "items": [
        {
          "text": "8.1. BSP gồm gì: bootloader, kernel, driver, rootfs, system, config, recovery, tools",
          "link": "/vi/lessons/bai-08-01-bsp-gom-gi-bootloader-kernel-driver-rootfs-system-config-recovery-tools/"
        },
        {
          "text": "8.2. Build firmware Zeratul: boot, tag, uImage, rootfs, system, recovery, config và offset flash",
          "link": "/vi/lessons/bai-08-02-build-firmware-zeratul-boot-tag-uimage-rootfs-system-recovery-config-va-offs/"
        },
        {
          "text": "8.3. Rootfs runtime: /etc/inittab, /etc/init.d/rcS, PATH, LD_LIBRARY_PATH, mount /system, mount /config",
          "link": "/vi/lessons/bai-08-03-rootfs-runtime-etc-inittab-etc-init-d-rcs-path-ld-library-path-mount-system/"
        },
        {
          "text": "8.4. Đưa app vào /system/bin, thư viện vào /system/lib hoặc /usr/lib, config vào /config",
          "link": "/vi/lessons/bai-08-04-dua-app-vao-system-bin-thu-vien-vao-system-lib-hoac-usr-lib-config-vao-confi/"
        },
        {
          "text": "8.5. Thiết kế startup script: chạy app, restart policy, log, pid file, stop/restart thủ công",
          "link": "/vi/lessons/bai-08-05-thiet-ke-startup-script-chay-app-restart-policy-log-pid-file-stop-restart-th/"
        },
        {
          "text": "8.6. Phân biệt update app, update rootfs/system và flash full firmware",
          "link": "/vi/lessons/bai-08-06-phan-biet-update-app-update-rootfs-system-va-flash-full-firmware/"
        },
        {
          "text": "8.7. Nguyên tắc an toàn khi flash, backup, rollback, không đụng efuse/secure boot khi chưa có phê duyệt",
          "link": "/vi/lessons/bai-08-07-nguyen-tac-an-toan-khi-flash-backup-rollback-khong-dung-efuse-secure-boot-kh/"
        },
        {
          "text": "8.8. Tạo gói firmware/release nội bộ kèm version, checksum, changelog và hướng dẫn nạp",
          "link": "/vi/lessons/bai-08-08-tao-goi-firmware-release-noi-bo-kem-version-checksum-changelog-va-huong-dan/"
        }
      ]
    },
    {
      "text": "Module 9. Debug Thực Chiến Theo Tầng",
      "collapsed": true,
      "items": [
        {
          "text": "9.1. Debug boot và kernel: UART log, bootargs, mount rootfs, driver probe, device node",
          "link": "/vi/lessons/bai-09-01-debug-boot-va-kernel-uart-log-bootargs-mount-rootfs-driver-probe-device-node/"
        },
        {
          "text": "9.2. Debug toolchain/runtime: binary sai kiến trúc, thiếu thư viện, sai libc, thiếu symbol",
          "link": "/vi/lessons/bai-09-02-debug-toolchain-runtime-binary-sai-kien-truc-thieu-thu-vien-sai-libc-thieu-s/"
        },
        {
          "text": "9.3. Debug sensor/ISP: sensor không nhận, không có frame, sai mode, sai màu, tối hình",
          "link": "/vi/lessons/bai-09-03-debug-sensor-isp-sensor-khong-nhan-khong-co-frame-sai-mode-sai-mau-toi-hinh/"
        },
        {
          "text": "9.4. Debug IMP bind và FrameSource: create channel lỗi, bind lỗi, stream on lỗi, buffer lỗi",
          "link": "/vi/lessons/bai-09-04-debug-imp-bind-va-framesource-create-channel-loi-bind-loi-stream-on-loi-buff/"
        },
        {
          "text": "9.5. Debug encoder: không ra stream, bitrate sai, file lỗi, frame drop, latency cao",
          "link": "/vi/lessons/bai-09-05-debug-encoder-khong-ra-stream-bitrate-sai-file-loi-frame-drop-latency-cao/"
        },
        {
          "text": "9.6. Debug OSD/audio/AI: lệch tọa độ, mất sync, AEC lỗi, AI chậm, metadata sai timestamp",
          "link": "/vi/lessons/bai-09-06-debug-osd-audio-ai-lech-toa-do-mat-sync-aec-loi-ai-cham-metadata-sai-timesta/"
        },
        {
          "text": "9.7. Debug tài nguyên hệ thống: memory, CPU, file descriptor, thread, storage, network",
          "link": "/vi/lessons/bai-09-07-debug-tai-nguyen-he-thong-memory-cpu-file-descriptor-thread-storage-network/"
        },
        {
          "text": "9.8. Viết báo cáo lỗi kỹ thuật: hiện tượng, môi trường, bước tái hiện, log, giả thuyết, kết luận, fix, test lại",
          "link": "/vi/lessons/bai-09-08-viet-bao-cao-loi-ky-thuat-hien-tuong-moi-truong-buoc-tai-hien-log-gia-thuyet/"
        }
      ]
    },
    {
      "text": "Module 10. Quy Trình Phát Triển Sản Phẩm Và Bàn Giao",
      "collapsed": true,
      "items": [
        {
          "text": "10.1. Quy trình nhận yêu cầu tính năng camera và phân rã thành tác động lên pipeline",
          "link": "/vi/lessons/bai-10-01-quy-trinh-nhan-yeu-cau-tinh-nang-camera-va-phan-ra-thanh-tac-dong-len-pipeli/"
        },
        {
          "text": "10.2. Thiết kế cấu hình sản phẩm: sensor profile, stream profile, OSD profile, AI profile, network profile",
          "link": "/vi/lessons/bai-10-02-thiet-ke-cau-hinh-san-pham-sensor-profile-stream-profile-osd-profile-ai-prof/"
        },
        {
          "text": "10.3. Quản lý source code app tách khỏi vendor SDK, tránh sửa trực tiếp file SDK khi không cần",
          "link": "/vi/lessons/bai-10-03-quan-ly-source-code-app-tach-khoi-vendor-sdk-tranh-sua-truc-tiep-file-sdk-kh/"
        },
        {
          "text": "10.4. Chuẩn commit, branch, changelog, build artifact và versioning nội bộ",
          "link": "/vi/lessons/bai-10-04-chuan-commit-branch-changelog-build-artifact-va-versioning-noi-bo/"
        },
        {
          "text": "10.5. Test plan tối thiểu: cold boot, long run, stream stability, snapshot, OSD, audio, AI, network, reboot",
          "link": "/vi/lessons/bai-10-05-test-plan-toi-thieu-cold-boot-long-run-stream-stability-snapshot-osd-audio-a/"
        },
        {
          "text": "10.6. Tài liệu kỹ thuật bắt buộc: build guide, run guide, debug guide, release note, known issues",
          "link": "/vi/lessons/bai-10-06-tai-lieu-ky-thuat-bat-buoc-build-guide-run-guide-debug-guide-release-note-kn/"
        },
        {
          "text": "10.7. Cách bàn giao cho người khác tiếp tục: sơ đồ, checklist, log mẫu, quyết định kỹ thuật, rủi ro còn lại",
          "link": "/vi/lessons/bai-10-07-cach-ban-giao-cho-nguoi-khac-tiep-tuc-so-do-checklist-log-mau-quyet-dinh-ky/"
        }
      ]
    },
    {
      "text": "Module 11. Capstone: Xây App Camera Sản Phẩm Tối Thiểu",
      "collapsed": true,
      "items": [
        {
          "text": "11.1. Chọn bài toán sản phẩm tối thiểu và xác định tiêu chí pass/fail",
          "link": "/vi/lessons/bai-11-01-chon-bai-toan-san-pham-toi-thieu-va-xac-dinh-tieu-chi-pass-fail/"
        },
        {
          "text": "11.2. Tạo app từ sample vendor với cấu trúc có thể bảo trì",
          "link": "/vi/lessons/bai-11-02-tao-app-tu-sample-vendor-voi-cau-truc-co-the-bao-tri/"
        },
        {
          "text": "11.3. Thêm cấu hình video: resolution, FPS, codec, bitrate, GOP, snapshot",
          "link": "/vi/lessons/bai-11-03-them-cau-hinh-video-resolution-fps-codec-bitrate-gop-snapshot/"
        },
        {
          "text": "11.4. Thêm OSD hoặc AI/IVS event ở mức demo sản phẩm",
          "link": "/vi/lessons/bai-11-04-them-osd-hoac-ai-ivs-event-o-muc-demo-san-pham/"
        },
        {
          "text": "11.5. Tích hợp app vào rootfs/system/startup và tạo gói chạy thử",
          "link": "/vi/lessons/bai-11-05-tich-hop-app-vao-rootfs-system-startup-va-tao-goi-chay-thu/"
        },
        {
          "text": "11.6. Bàn giao capstone: source, binary, firmware/gói deploy, log, test report, known issues, rollback note",
          "link": "/vi/lessons/bai-11-06-ban-giao-capstone-source-binary-firmware-goi-deploy-log-test-report-known-is/"
        }
      ]
    }
  ],
  "/vi/modules/": [
    {
      "text": "11 module",
      "items": [
        {
          "text": "Module 1. Nhìn Camera Nhúng Như Một Hệ Thống Hoàn Chỉnh",
          "link": "/vi/modules/module-01/"
        },
        {
          "text": "Module 2. Đọc SDK T32/T33 Không Bị Lạc",
          "link": "/vi/modules/module-02/"
        },
        {
          "text": "Module 3. Dựng Môi Trường Build Và Runtime Đúng ABI",
          "link": "/vi/modules/module-03/"
        },
        {
          "text": "Module 4. Làm Chủ IMP Media Pipeline Cốt Lõi",
          "link": "/vi/modules/module-04/"
        },
        {
          "text": "Module 5. Sensor, ISP Và Chất Lượng Hình Ảnh",
          "link": "/vi/modules/module-05/"
        },
        {
          "text": "Module 6. Encoder, Bitrate, Snapshot Và Stream Output",
          "link": "/vi/modules/module-06/"
        },
        {
          "text": "Module 7. OSD, Audio, IVS Và AI Metadata",
          "link": "/vi/modules/module-07/"
        },
        {
          "text": "Module 8. BSP, Rootfs, Startup Và Đóng Gói Firmware",
          "link": "/vi/modules/module-08/"
        },
        {
          "text": "Module 9. Debug Thực Chiến Theo Tầng",
          "link": "/vi/modules/module-09/"
        },
        {
          "text": "Module 10. Quy Trình Phát Triển Sản Phẩm Và Bàn Giao",
          "link": "/vi/modules/module-10/"
        },
        {
          "text": "Module 11. Capstone: Xây App Camera Sản Phẩm Tối Thiểu",
          "link": "/vi/modules/module-11/"
        }
      ]
    }
  ],
  "/vi/projects/": [
    {
      "text": "Project module",
      "items": [
        {
          "text": "Dự án Module 01",
          "link": "/vi/projects/project-module-01/"
        },
        {
          "text": "Dự án Module 02",
          "link": "/vi/projects/project-module-02/"
        },
        {
          "text": "Dự án Module 03",
          "link": "/vi/projects/project-module-03/"
        },
        {
          "text": "Dự án Module 04",
          "link": "/vi/projects/project-module-04/"
        },
        {
          "text": "Dự án Module 05",
          "link": "/vi/projects/project-module-05/"
        },
        {
          "text": "Dự án Module 06",
          "link": "/vi/projects/project-module-06/"
        },
        {
          "text": "Dự án Module 07",
          "link": "/vi/projects/project-module-07/"
        },
        {
          "text": "Dự án Module 08",
          "link": "/vi/projects/project-module-08/"
        },
        {
          "text": "Dự án Module 09",
          "link": "/vi/projects/project-module-09/"
        },
        {
          "text": "Dự án Module 10",
          "link": "/vi/projects/project-module-10/"
        },
        {
          "text": "Dự án Module 11",
          "link": "/vi/projects/project-module-11/"
        }
      ]
    }
  ],
  "/vi/resources/": [
    {
      "text": "Tài nguyên",
      "items": [
        {
          "text": "checklist-ky-thuat",
          "link": "/vi/resources/checklist-ky-thuat/"
        },
        {
          "text": "mau-bang-chung-bai-hoc",
          "link": "/vi/resources/mau-bang-chung-bai-hoc/"
        },
        {
          "text": "mau-rca",
          "link": "/vi/resources/mau-rca/"
        },
        {
          "text": "mau-release-package",
          "link": "/vi/resources/mau-release-package/"
        },
        {
          "text": "worksheet-sdk-navigation",
          "link": "/vi/resources/worksheet-sdk-navigation/"
        }
      ]
    }
  ],
  "/vi/glossary/": [
    {
      "text": "Glossary",
      "items": [
        {
          "text": "concept-map",
          "link": "/vi/glossary/concept-map/"
        },
        {
          "text": "glossary",
          "link": "/vi/glossary/glossary/"
        },
        {
          "text": "misconception-map",
          "link": "/vi/glossary/misconception-map/"
        },
        {
          "text": "term-cards",
          "link": "/vi/glossary/term-cards/"
        }
      ]
    }
  ],
  "/vi/assessments/": [
    {
      "text": "Đánh giá",
      "items": [
        {
          "text": "checklist-mentor",
          "link": "/vi/assessments/checklist-mentor/"
        },
        {
          "text": "diagnostic",
          "link": "/vi/assessments/diagnostic/"
        },
        {
          "text": "rubric-capstone",
          "link": "/vi/assessments/rubric-capstone/"
        },
        {
          "text": "rubric-module-01",
          "link": "/vi/assessments/rubric-module-01/"
        },
        {
          "text": "rubric-module-02",
          "link": "/vi/assessments/rubric-module-02/"
        },
        {
          "text": "rubric-module-03",
          "link": "/vi/assessments/rubric-module-03/"
        },
        {
          "text": "rubric-module-04",
          "link": "/vi/assessments/rubric-module-04/"
        },
        {
          "text": "rubric-module-05",
          "link": "/vi/assessments/rubric-module-05/"
        },
        {
          "text": "rubric-module-06",
          "link": "/vi/assessments/rubric-module-06/"
        },
        {
          "text": "rubric-module-07",
          "link": "/vi/assessments/rubric-module-07/"
        },
        {
          "text": "rubric-module-08",
          "link": "/vi/assessments/rubric-module-08/"
        },
        {
          "text": "rubric-module-09",
          "link": "/vi/assessments/rubric-module-09/"
        },
        {
          "text": "rubric-module-10",
          "link": "/vi/assessments/rubric-module-10/"
        },
        {
          "text": "rubric-module-11",
          "link": "/vi/assessments/rubric-module-11/"
        }
      ]
    }
  ],
  "/vi/capstone/": [
    {
      "text": "Capstone",
      "items": [
        {
          "text": "capstone-brief",
          "link": "/vi/capstone/capstone-brief/"
        },
        {
          "text": "goi-ban-giao-cuoi-khoa",
          "link": "/vi/capstone/goi-ban-giao-cuoi-khoa/"
        },
        {
          "text": "yeu-cau-ky-thuat",
          "link": "/vi/capstone/yeu-cau-ky-thuat/"
        }
      ]
    }
  ],
  "/vi/": [
    {
      "text": "Bắt đầu",
      "items": [
        {
          "text": "Tổng quan",
          "link": "/vi/"
        },
        {
          "text": "Bản đồ",
          "link": "/vi/ban-do-giao-trinh/"
        },
        {
          "text": "Kiểm định",
          "link": "/vi/kiem-dinh-chat-luong/"
        }
      ]
    },
    {
      "text": "Module 1-6",
      "items": [
        {
          "text": "Module 1. Nhìn Camera Nhúng Như Một Hệ Thống Hoàn Chỉnh",
          "link": "/vi/modules/module-01/"
        },
        {
          "text": "Module 2. Đọc SDK T32/T33 Không Bị Lạc",
          "link": "/vi/modules/module-02/"
        },
        {
          "text": "Module 3. Dựng Môi Trường Build Và Runtime Đúng ABI",
          "link": "/vi/modules/module-03/"
        },
        {
          "text": "Module 4. Làm Chủ IMP Media Pipeline Cốt Lõi",
          "link": "/vi/modules/module-04/"
        },
        {
          "text": "Module 5. Sensor, ISP Và Chất Lượng Hình Ảnh",
          "link": "/vi/modules/module-05/"
        },
        {
          "text": "Module 6. Encoder, Bitrate, Snapshot Và Stream Output",
          "link": "/vi/modules/module-06/"
        }
      ]
    },
    {
      "text": "Module 7-11",
      "items": [
        {
          "text": "Module 7. OSD, Audio, IVS Và AI Metadata",
          "link": "/vi/modules/module-07/"
        },
        {
          "text": "Module 8. BSP, Rootfs, Startup Và Đóng Gói Firmware",
          "link": "/vi/modules/module-08/"
        },
        {
          "text": "Module 9. Debug Thực Chiến Theo Tầng",
          "link": "/vi/modules/module-09/"
        },
        {
          "text": "Module 10. Quy Trình Phát Triển Sản Phẩm Và Bàn Giao",
          "link": "/vi/modules/module-10/"
        },
        {
          "text": "Module 11. Capstone: Xây App Camera Sản Phẩm Tối Thiểu",
          "link": "/vi/modules/module-11/"
        }
      ]
    }
  ]
};
const viThemeConfig = { nav, search: { provider: "local" }, sidebar, outline: { level: [2, 3], label: "Trong trang này" }, docFooter: { prev: "Trang trước", next: "Trang sau" }, lastUpdated: { text: "Cập nhật lần cuối" }, returnToTopLabel: "Trở lên trên cùng", sidebarMenuLabel: "Menu", darkModeSwitchLabel: "Giao diện", lightModeSwitchTitle: "Chuyển sang chế độ sáng", darkModeSwitchTitle: "Chuyển sang chế độ tối" };
export default withMermaid(defineConfig({ title: "Giáo Trình Firmware Camera T32/T33", description: "Cổng học liệu nội bộ cho đào tạo firmware camera T32/T33.", base: process.env.VITEPRESS_BASE || "/", cleanUrls: true, lastUpdated: true, appearance: true, ignoreDeadLinks: false, srcExclude: ["README.md"], head: [["link", { rel: "icon", type: "image/svg+xml", href: brandLogo }]], markdown: { theme: { light: "github-light", dark: "github-dark" } }, locales: { root: { label: "Tiếng Việt", lang: "vi-VN", link: "/vi/", themeConfig: viThemeConfig } }, themeConfig: { logo: brandLogo, siteTitle: "Firmware Camera T32/T33", ...viThemeConfig }, mermaid: { theme: "base" } }));
