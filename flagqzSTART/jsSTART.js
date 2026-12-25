// ================================
// 1. CHỌN PHẠM VI CHƠI
// ================================
const scopeButtons = document.querySelectorAll(".scope-btn");
const startButton = document.getElementById("start-button");
const loginNote = document.getElementById("login-note");
const showHint = document.getElementById("show-hint");

// Lấy đúng nút đang được tô sẵn trong HTML
let selectedScope = document.querySelector(".scope-btn.selected").dataset.scope;

// Cập nhật dòng chữ và mở lại nút bắt đầu
function resetState() {
    const hintStatus = showHint.checked
        ? "Đã bật tùy chọn gắn cờ câu trả lời."
        : "Bạn chưa bật tùy chọn gắn cờ câu trả lời.";

    loginNote.textContent = "Bạn đã chọn: " + selectedScope + ". " + hintStatus;

    startButton.textContent = "Bắt đầu chơi";
    startButton.disabled = false;
    startButton.style.opacity = "1";
}

scopeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        scopeButtons.forEach(function (item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedScope = button.dataset.scope;
        resetState();
    });
});

showHint.addEventListener("change", resetState);

// ================================
// 2. NÚT BẮT ĐẦU CHƠI
// ================================
startButton.addEventListener("click", function () {
    startButton.textContent = "Đã chọn phạm vi chơi";
    startButton.disabled = true;
    startButton.style.opacity = "0.85";
});

resetState();
