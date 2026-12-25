// ================================
// 1. CHỌN PHẠM VI CHƠI
// ================================
const scopeButtons = document.querySelectorAll(".scope-btn");
let selectedScope = "Toàn thế giới";

scopeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        // Bỏ trạng thái được chọn ở tất cả nút
        scopeButtons.forEach(function (item) {
            item.classList.remove("selected");
        });

        // Đánh dấu nút vừa bấm
        button.classList.add("selected");

        // Lưu phạm vi đang chọn
        selectedScope = button.dataset.scope;
    });
});

// ================================
// 2. NÚT BẮT ĐẦU CHƠI
// ================================
const startButton = document.getElementById("start-button");
const loginNote = document.getElementById("login-note");
const showHint = document.getElementById("show-hint");

startButton.addEventListener("click", function () {
    const hintStatus = showHint.checked
        ? "Đã bật tùy chọn gắn cờ câu trả lời."
        : "Bạn chưa bật tùy chọn gắn cờ câu trả lời.";

    loginNote.textContent =
        "Bạn đã chọn: " + selectedScope + ". " + hintStatus;

    startButton.textContent = "Đã chọn phạm vi chơi";
    startButton.disabled = true;
    startButton.style.opacity = "0.85";
});
