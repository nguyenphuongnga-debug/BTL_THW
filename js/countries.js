
function TimKiem() {
    let country = document.getElementById("searchCountry").value;

    if (country == "") {
        alert("Vui lòng nhập tên quốc gia!");
        return;
    }
}

const url = `https://api.restcountries.com/countries/v5`;
const key = `rc_live_18d90313664a4157860ee011ecf51929`;

let allCountries = [];

async function fetchCountries() {
    try {
        let offset = 0;
        let more = true;

        while (more) {
            const response = await fetch(`${url}?limit=100&offset=${offset}`,
                { headers: { 'Authorization': `Bearer ${key}` } }
            );
            const data = await response.json();
            allCountries.push(...data.data.objects);
            more = data.data.meta.more;
            offset += 100;
        }

        const PER_PAGE = 12;
        let currentPage = 1;
        function update() {
            const list = allCountries;         
            const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
            if (currentPage > totalPages) currentPage = totalPages;

            const start = (currentPage - 1) * PER_PAGE;
            veThe(list.slice(start, start + PER_PAGE));
            renderPagination(totalPages);
            document.getElementById("result-count").textContent =
                `Tìm thấy ${list.length} quốc gia`;
        }

        function renderPagination(totalPages) {
            const pages = [];
            for (let p = 1; p <= totalPages; p++) {
                if (p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1) {
                    pages.push(p);
                } else if (pages[pages.length - 1] !== "...") {
                    pages.push("...");
                }
            }

            const items = pages.map(p => p === "..."
                ? `<li class="page-item disabled"><span class="page-link">…</span></li>`
                : `<li class="page-item ${p === currentPage ? "active" : ""}">
               <button type="button" class="page-link" data-page="${p}">${p}</button>
           </li>`
            );

            document.getElementById("pagination").innerHTML = `
        <li class="page-item ${currentPage === 1 ? "disabled" : ""}">
            <button type="button" class="page-link" data-page="${currentPage - 1}" aria-label="Trang trước">‹</button>
        </li>
        ${items.join("")}
        <li class="page-item ${currentPage === totalPages ? "disabled" : ""}">
            <button type="button" class="page-link" data-page="${currentPage + 1}" aria-label="Trang sau">›</button>
        </li>`;
        }

        // Một sự kiện cho cả hàng nút
        document.getElementById("pagination").addEventListener("click", (e) => {
            const btn = e.target.closest("button[data-page]");
            if (!btn) return;
            currentPage = Number(btn.dataset.page);
            update();
            document.getElementById("KetQua").scrollIntoView({ behavior: "smooth" });
        });
        console.log("All countries: ", allCountries.length);
        console.log(allCountries);
    }
    catch (error) {
        console.error("Không tải được: ", error);
    }
}

const ChuyenChauLuc = {
    Asia: "Châu Á", Europe: "Châu Âu", Africa: "Châu Phi",
    Americas: "Châu Mỹ", Oceania: "Châu Đại Dương", Antarctic: "Châu Nam Cực"
};

function veThe(danhSach) {
    document.getElementById("DanhSach").innerHTML = danhSach.map(c =>
        `
        <div class="col mb-4">
            <div class="card h-100 ">
                 <div class="card-body">
            <div class="position-relative">
                <img src="${c.flag.url_svg}" height="150" class="flagimg w-100 object-fit-cover my-0 mx-auto" alt="Cờ ${c.names.common}">
            </div>
            <div class="d-flex justify-content-between align-items-center mt-4 mb-2">
                <h5 class="card-title mb-0">${c.names.common}</h5>
                <img src="assets/images/grey heart.png" class="heart" width="24" height="24" alt="Yêu thích" class="heart flex-shrink-0"  >
            </div>
            <p class="card-text mb-1">Thủ đô: ${c.capitals?.[0]?.name ?? "Không có"}</p>
            <p class="card-text mb-3">Dân số: ${c.population?.toLocaleString("vi-VN") ?? "Không rõ"}</p>
            <span type="button"class="badge rounded-pill border text-dark bg-white fw-semibold mt-auto align-self-start px-3 py-2">
            ${ChuyenChauLuc[c.region] ?? c.region}</span>
        </div>
    </div>
</div>
        `
    ).join("");
}
fetchCountries();














