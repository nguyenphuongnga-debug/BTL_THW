const url = `https://api.restcountries.com/countries/v5`;
const key = `rc_live_18d90313664a4157860ee011ecf51929`;
const CACHE_KEY = "we_countries_v2";
const Extime = 7* 24 * 60 * 60 * 1000;

function rutGon(c) {
    return {
        code: c.codes?.alpha_3 ?? null,
        name: c.names?.common ?? "",
        flag: c.flag?.url_svg ?? "",
        capital: c.captials?.[0]?.name ?? "",
        region: c.region ?? "",
        population: c.population ?? null,
        area: c.area ?? null
    };
}

async function fetchFromApi() {
        const list = [];
        let offset = 0;
        let more = true;

        while (more) {
            const response = await fetch(`${url}?limit=100&offset=${offset}`,
                { headers: { 'Authorization': `Bearer ${key}` } }
            );
            if (!response.ok) {
                throw new Error(`API báo lỗi ${response.status}`);
            }
            const data = await response.json();
            list.push(...data.data.objects.map(rutGon));
            more = data.data.meta.more;
            offset += 100;
        }
        return list;
}
function readCache(ignoreExpiry = false) {
    try {
        const saved = JSON.parse(localStorage.getItem(CACHE_KEY));
        if (saved && (ignoreExpiry || Date.now() - saved.time < Extime)) {
            return saved.data;
        }
    } catch (e) { }
    return null;
}

function writeCache(list) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data: list }));
    } catch (e) {
        console.warn("Không lưu được bộ nhớ tạm:", e);
    }
}
async function getAllCountries() {
    const fresh = readCache();
    if (fresh) return fresh;

    try {
        const list = await fetchFromApi();
        writeCache(list);
        return list;
    } catch (error) {
        const old = readCache(true);         // API lỗi: dùng tạm bản cũ nếu còn
        if (old) {
            console.warn("API lỗi, dùng dữ liệu đã lưu:", error.message);
            return old;
        }
        throw error;
    }
}
