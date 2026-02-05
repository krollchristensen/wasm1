mod utils;

use wasm_bindgen::prelude::*;

// opgave 0 temperatur og enheder
#[wasm_bindgen]
pub fn c_to_f(c: f64) -> f64 {
    (c * 9.0 / 5.0) + 32.0
}

#[wasm_bindgen]
pub fn km_to_miles(km: f64) -> f64 {
    km * 0.621371
}

// opgave 1 mobilabonnement billigste pris
#[wasm_bindgen]
pub fn min_price(prices: &[u32]) -> u32 {
    let mut min = u32::MAX;
    for &p in prices {
        if p < min {
            min = p;
        }
    }
    if min == u32::MAX { 0 } else { min }
}

// opgave 2 webshop rabat
#[wasm_bindgen]
pub fn apply_discount(total_ore: u32, percent: u32) -> u32 {
    let p = if percent > 100 { 100 } else { percent };
    let discount = (total_ore as u64 * p as u64) / 100;
    (total_ore as u64 - discount) as u32
}

// opgave 3 pizza ordre statistik
#[wasm_bindgen]
pub fn count_id(ids: &[u32], target: u32) -> u32 {
    let mut count = 0;
    for &x in ids {
        if x == target {
            count += 1;
        }
    }
    count
}

// opgave 4 sensor check min max avg
#[wasm_bindgen]
pub fn sensor_stats(values: &[u32]) -> String {
    if values.is_empty() {
        return "{\"min\":0,\"max\":0,\"avg\":0}".to_string();
    }

    let mut min = u32::MAX;
    let mut max = 0u32;
    let mut sum: u64 = 0;

    for &v in values {
        if v < min { min = v; }
        if v > max { max = v; }
        sum += v as u64;
    }

    let avg = (sum / values.len() as u64) as u32;
    format!("{{\"min\":{},\"max\":{},\"avg\":{}}}", min, max, avg)
}
