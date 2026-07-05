const videoWelcome = document.getElementById('video-welcome');
const videoTravel = document.getElementById('video-travel');
const loginForm = document.getElementById('login-form');

// Bộ kiểm tra báo lỗi chủ động nếu tên file trong thư mục bị sai dấu/sai chữ
videoWelcome.onerror = function() {
    alert("LỖI: Không tìm thấy hoặc lỗi định dạng file 'Khám phá VN.mp4'. Bạn hãy kiểm tra lại tên file!");
};
videoTravel.onerror = function() {
    alert("LỖI: Không tìm thấy hoặc lỗi định dạng file '1. CAPY XUẤT PHÁT ĐI DU LỊCH.mp4'!");
};

// --- SỰ KIỆN 1: BẤM NÚT BẮT ĐẦU THÁM HIỂM ---
document.getElementById('btn-start-game').addEventListener('click', () => {
    const overlay = document.getElementById('start-overlay');
    if (overlay) overlay.remove();

    // Hiện video chào đầu tiên và bắt đầu phát
    videoWelcome.style.display = 'block';
    videoWelcome.currentTime = 0;
    
    let playPromise = videoWelcome.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            alert("Trình duyệt chặn phát video tự động. Vui lòng bấm vào màn hình để cho phép.");
            console.log("Chi tiết lỗi trình duyệt:", error);
        });
    }
});

// --- SỰ KIỆN 2: KHI VIDEO CHÀO ĐẦU TIÊN CHẠY XONG ---
videoWelcome.onended = function() {
    // Tự động bật bảng đăng nhập 3D nẩy lên mượt mà
    loginForm.style.display = 'block';
};

// --- SỰ KIỆN 3: XỬ LÝ KHI BẤM NÚT "LÊN PHI THUYỀN 🚀" ---
document.getElementById('btn-submit').addEventListener('click', () => {
    const họTên = document.getElementById('p-name').value.trim();
    const trườngHọc = document.getElementById('p-school').value.trim();
    const tênLớp = document.getElementById('p-class').value.trim();

    if (họTên && trườngHọc && tênLớp) {
        // 1. Ẩn video chào và bảng đăng nhập đi
        videoWelcome.style.display = 'none';
        loginForm.style.display = 'none';

        // 2. Hiển thị và chạy ngay video hành trình 2
        videoTravel.style.display = 'block';
        videoTravel.currentTime = 0;
        
        videoTravel.play().catch(error => {
            console.log("Lỗi tự phát video hành trình:", error);
        });

        // Xử lý sự kiện khi video du lịch kết thúc hoàn toàn
        videoTravel.onended = function() {
            alert(`Chúc mừng nhà thám hiểm tài ba ${họTên}!\nPhi thuyền của chúng ta đã hạ cánh an toàn! Hãy chuẩn bị giải mật mã tiếp theo cùng Capy nhé!`);
        };

    } else {
        // Cảnh báo nếu các bạn nhỏ bỏ trống ô nhập liệu
        alert("Bạn nhỏ ơi, hãy điền đầy đủ Tên, Trường và Lớp để Capy phát vé lên phi thuyền nha!");
    }
});