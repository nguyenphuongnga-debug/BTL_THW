
// 1. CHỌN PHẠM VI CHƠI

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