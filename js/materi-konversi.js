"use strict";

/* Materi: konversi pecahan, desimal, dan persen */

(function () {
    const numerator = document.getElementById("numerator");
    const denominator = document.getElementById("denominator");
    const decimal = document.getElementById("decimal");
    const percent = document.getElementById("percent");
    const conversionStatus = document.getElementById("conversion-status");

    // Pastikan elemen konversi tersedia sebelum memasang event.
    if (!numerator || !denominator || !decimal || !percent || !conversionStatus) {
        return;
    }

    const MAX_NUMERATOR = 10;
    const MAX_DENOMINATOR = 100;

    function parseValue(value) {
        return Number(value.trim().replace(/,/g, "."));
    }

    function gcd(a, b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b !== 0) {
            const temp = b;
            b = a % b;
            a = temp;
        }
        return a || 1;
    }

    function formatDecimal(value) {
        return new Intl.NumberFormat("id-ID", {
            maximumFractionDigits: 10
        }).format(value);
    }

    // Cari pecahan paling dekat dengan batas pembilang 0-10 dan penyebut 1-100.
    function findBoundedFraction(value) {
        let best = null;
        let smallestDifference = Infinity;

        for (let d = 1; d <= MAX_DENOMINATOR; d += 1) {
            for (let n = 0; n <= MAX_NUMERATOR; n += 1) {
                const difference = Math.abs(value - (n / d));
                if (difference < smallestDifference) {
                    smallestDifference = difference;
                    best = { numerator: n, denominator: d };
                }
            }
        }

        const divisor = gcd(best.numerator, best.denominator);
        return {
            numerator: best.numerator / divisor,
            denominator: best.denominator / divisor,
            difference: smallestDifference
        };
    }

    // Perbarui desimal dan persen tanpa mengubah pecahan yang sedang diketik.
    function updateFromFraction(value) {
        decimal.value = formatDecimal(value);
        percent.value = formatDecimal(value * 100);
        conversionStatus.textContent =
            "Konversi berhasil! Pecahan, desimal, dan persen memiliki nilai yang sama.";
    }

    function convertFraction() {
        const numeratorText = numerator.value.trim();
        const denominatorText = denominator.value.trim();

        if (numeratorText === "" || denominatorText === "") {
            conversionStatus.textContent =
                "Silakan isi pembilang dan penyebut.";
            return;
        }

        const n = Number(numeratorText);
        const d = Number(denominatorText);

        if (!Number.isInteger(n) || n < 0 || n > MAX_NUMERATOR) {
            conversionStatus.textContent =
                "Pembilang harus berupa bilangan bulat dari 0 sampai 10.";
            return;
        }

        if (!Number.isInteger(d) || d < 1 || d > MAX_DENOMINATOR) {
            conversionStatus.textContent =
                "Penyebut harus berupa bilangan bulat dari 1 sampai 100.";
            return;
        }

        updateFromFraction(n / d);
    }

    // Konversi desimal/persen ke pecahan dengan batas yang ditentukan.
    function updateFromValue(value, sourceName) {
        if (!Number.isFinite(value) || value < 0) {
            conversionStatus.textContent =
                "Masukkan nilai tidak negatif yang valid.";
            return;
        }

        if (value > MAX_NUMERATOR) {
            conversionStatus.textContent =
                "Nilai tersebut belum dapat ditampilkan sebagai pecahan dengan pembilang maksimal 10.";
            return;
        }

        const fraction = findBoundedFraction(value);
        numerator.value = fraction.numerator;
        denominator.value = fraction.denominator;
        decimal.value = formatDecimal(value);
        percent.value = formatDecimal(value * 100);

        if (fraction.difference > 0.000000001) {
            conversionStatus.textContent =
                "Nilai " + sourceName + " ditampilkan sebagai pecahan terdekat dengan pembilang maksimal 10 dan penyebut maksimal 100.";
        } else {
            conversionStatus.textContent =
                "Konversi berhasil! Ketiga bentuk bilangan memiliki nilai yang sama.";
        }
    }

    function convertDecimal() {
        if (decimal.value.trim() === "") {
            conversionStatus.textContent = "Masukkan nilai desimal.";
            return;
        }
        const value = parseValue(decimal.value);
        if (!Number.isFinite(value)) {
            conversionStatus.textContent = "Masukkan nilai desimal yang valid.";
            return;
        }
        updateFromValue(value, "desimal");
    }

    function convertPercent() {
        if (percent.value.trim() === "") {
            conversionStatus.textContent = "Masukkan nilai persen.";
            return;
        }
        const value = parseValue(percent.value);
        if (!Number.isFinite(value)) {
            conversionStatus.textContent = "Masukkan nilai persen yang valid.";
            return;
        }
        updateFromValue(value / 100, "persen");
    }

    numerator.addEventListener("input", convertFraction);
    denominator.addEventListener("input", convertFraction);
    decimal.addEventListener("input", convertDecimal);
    percent.addEventListener("input", convertPercent);
})();
