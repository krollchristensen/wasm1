import init, {
    c_to_f,
    km_to_miles,
    min_price,
    apply_discount,
    count_id,
    sensor_stats
} from "../pkg/wasm1.js";

await init();

function parseU32List(text) {
    const parts = text.split(",").map(s => s.trim()).filter(s => s.length > 0);
    const nums = parts.map(x => Number(x)).filter(n => Number.isFinite(n) && n >= 0);
    return new Uint32Array(nums.map(n => Math.floor(n)));
}

// opgave 0
document.getElementById("btnCToF").addEventListener("click", () => {
    const c = Number(document.getElementById("inC").value);
    const f = c_to_f(c);
    document.getElementById("outCToF").textContent = `${c} C = ${f.toFixed(2)} F`;
});

document.getElementById("btnKmToMiles").addEventListener("click", () => {
    const km = Number(document.getElementById("inKm").value);
    const miles = km_to_miles(km);
    document.getElementById("outKmToMiles").textContent = `${km} km = ${miles.toFixed(3)} miles`;
});

// opgave 1
document.getElementById("btnMinPrice").addEventListener("click", () => {
    const arr = parseU32List(document.getElementById("inPrices").value);
    const m = min_price(arr);
    document.getElementById("outMinPrice").textContent = `billigste pris: ${m}`;
});

// opgave 2
document.getElementById("btnDiscount").addEventListener("click", () => {
    const total = Number(document.getElementById("inTotalOre").value);
    const percent = Number(document.getElementById("inDiscount").value);
    const out = apply_discount(Math.floor(total), Math.floor(percent));
    document.getElementById("outDiscount").textContent = `nyt beløb: ${out} øre`;
});

// opgave 3
document.getElementById("btnCountId").addEventListener("click", () => {
    const arr = parseU32List(document.getElementById("inOrders").value);
    const target = Number(document.getElementById("inTargetId").value);
    const c = count_id(arr, Math.floor(target));
    document.getElementById("outCountId").textContent = `forekomster: ${c}`;
});

// opgave 4
document.getElementById("btnSensorStats").addEventListener("click", () => {
    const arr = parseU32List(document.getElementById("inSensors").value);
    const json = sensor_stats(arr);
    const obj = JSON.parse(json);
    document.getElementById("outSensorStats").textContent =
        `min=${obj.min} max=${obj.max} avg=${obj.avg}`;
});
