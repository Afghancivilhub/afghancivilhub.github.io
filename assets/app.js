
"use strict";

/* =========================================
   AfghanCivil - ابزارهای محاسباتی
   نسخه اول: ابزارهای ۱ تا ۴
   ========================================= */

/* تبدیل ارقام فارسی و عربی به انگلیسی */
function normalizeCivilDigits(value) {
  const digits = {
    "۰": "0", "۱": "1", "۲": "2", "۳": "3",
    "۴": "4", "۵": "5", "۶": "6", "۷": "7",
    "۸": "8", "۹": "9",
    "٠": "0", "١": "1", "٢": "2", "٣": "3",
    "٤": "4", "٥": "5", "٦": "6", "٧": "7",
    "٨": "8", "٩": "9"
  };

  return String(value)
    .replace(/[۰-۹٠-٩]/g, digit => digits[digit])
    .replace(/٫/g, ".")
    .replace(/[٬،,]/g, "")
    .trim();
}

/* خواندن عدد از یک فیلد */
function readCivilNumber(id) {
  const element = document.getElementById(id);

  if (!element) return NaN;

  const value = normalizeCivilDigits(element.value);

  if (value === "") return NaN;

  const number = Number(value);

  return Number.isFinite(number) ? number : NaN;
}

/* نمایش منظم اعداد */
function civilFormat(value, maximumFractionDigits = 3) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits,
    minimumFractionDigits: 0
  }).format(value);
}

/* نمایش نتیجه */

function showCivilResult(id, message) {
  const element = document.getElementById(id);

  if (!element) {
    console.error("Result element not found:", id);
    return;
  }

  element.innerHTML = message;
}

/* بررسی عدد مثبت */
function isPositive(value) {
  return Number.isFinite(value) && value > 0;
}

/* بررسی تعداد صحیح مثبت */
function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}

/* =========================================
   ابزار ۱: محاسبه حجم کانکریت
   فرمول: طول × عرض × ضخامت × تعداد
   ========================================= */

function calculateConcrete() {
  const length = readCivilNumber("concrete-length");
  const width = readCivilNumber("concrete-width");
  const height = readCivilNumber("concrete-height");
  const quantity = readCivilNumber("concrete-quantity");

  if (
    !isPositive(length) ||
    !isPositive(width) ||
    !isPositive(height) ||
    !isPositiveInteger(quantity)
  ) {
    showCivilResult(
      "concrete-result",
      "لطفاً تمام ابعاد را به شکل عدد مثبت و تعداد را به شکل عدد صحیح مثبت وارد کنید."
    );
    return;
  }

  const volume = length * width * height * quantity;

  showCivilResult(
    "concrete-result",
    "حجم مجموعی کانکریت: " + civilFormat(volume) + " متر مکعب (m³)"
  );
}

/* =========================================
   ابزار ۲: محاسبه وزن سیخ‌گول
   وزن هر متر = قطر² ÷ 162
   ========================================= */

function calculateSteel() {
  const diameter = readCivilNumber("steel-diameter");
  const length = readCivilNumber("steel-length");
  const quantity = readCivilNumber("steel-quantity");

  if (
    !isPositive(diameter) ||
    !isPositive(length) ||
    !isPositiveInteger(quantity)
  ) {
    showCivilResult(
      "steel-result",
      "لطفاً قطر، طول و تعداد را به شکل درست و مثبت وارد کنید."
    );
    return;
  }

  const weightPerMeter = (diameter * diameter) / 162;
  const totalLength = length * quantity;
  const totalWeight = weightPerMeter * totalLength;

  showCivilResult(
    "steel-result",
    "وزن هر متر: " + civilFormat(weightPerMeter, 3) + " کیلوگرام\n" +
    "طول مجموعی: " + civilFormat(totalLength) + " متر\n" +
    "وزن مجموعی: " + civilFormat(totalWeight) + " کیلوگرام"
  );
}

/* =========================================
   ابزار ۳: محاسبه مساحت مستطیل
   فرمول: طول × عرض
   ========================================= */

function calculateArea() {
  const length = readCivilNumber("area-length");
  const width = readCivilNumber("area-width");

  if (!isPositive(length) || !isPositive(width)) {
    showCivilResult(
      "area-result",
      "لطفاً طول و عرض را به شکل عدد مثبت وارد کنید."
    );
    return;
  }

  const area = length * width;

  showCivilResult(
    "area-result",
    "مساحت مستطیل: " + civilFormat(area) + " متر مربع (m²)"
  );
}

/* =========================================
   ابزار ۴: تبدیل واحد طول
   واحد پایه: متر
   ========================================= */

function convertUnit() {
  const value = readCivilNumber("unit-value");
  const from = document.getElementById("unit-from");
  const to = document.getElementById("unit-to");

  const factors = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000
  };

  const unitNames = {
    mm: "ملی‌متر (mm)",
    cm: "سانتی‌متر (cm)",
    m: "متر (m)",
    km: "کیلومتر (km)"
  };

  if (
    !isPositive(value) ||
    !from ||
    !to ||
    !Object.prototype.hasOwnProperty.call(factors, from.value) ||
    !Object.prototype.hasOwnProperty.call(factors, to.value)
  ) {
    showCivilResult(
      "unit-result",
      "لطفاً مقدار مثبت و واحدهای معتبر مبدأ و مقصد را انتخاب کنید."
    );
    return;
  }

  const resultInMeters = value * factors[from.value];
  const converted = resultInMeters / factors[to.value];

  showCivilResult(
    "unit-result",
    civilFormat(value) + " " + unitNames[from.value] +
    " = " + civilFormat(converted, 6) + " " + unitNames[to.value]
  );
}

/* =========================================
   پاک‌کردن فیلدها و نتیجه هر ابزار
   ========================================= */

function clearCalculator(button) {
  const card = button.closest(".calculator-card");
  if (!card) return;

  card.querySelectorAll("input").forEach(input => {
    input.value = input.defaultValue;
  });

  card.querySelectorAll("select").forEach(select => {
    select.selectedIndex = 0;
    select.dispatchEvent(new Event("change"));
  });

  const result = card.querySelector(".result");

  if (result) {
    result.textContent = "نتیجهٔ محاسبه در این بخش نمایش داده می‌شود.";
  }
}

/* =========================================
   راه‌اندازی ابزارها پس از بارگذاری صفحه
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* فعال‌سازی دکمه‌های محاسبه در تمام ابزارها */
  document.querySelectorAll(".calculator-card").forEach(card => {

    /* پشتیبانی از ساختار قدیمی و جدید دکمه‌ها */
    const button = card.querySelector(
      ".calculate-btn, button[data-calc]"
    );

    if (!button) return;

    button.addEventListener("click", function (event) {
      event.preventDefault();

      /* خواندن نوع ابزار از کارت یا دکمه */
      const calculator = card.dataset.calc || button.dataset.calc;

      switch (calculator) {

        case "concrete":
          calculateConcrete();
          break;

        case "steel":
          calculateSteel();
          break;

        case "area":
          calculateArea();
          break;

        case "unit":
          convertUnit();
          break;

        case "excavation":
          calculateExcavation();
          break;

        case "slope":
          calculateSlope();
          break;

        case "brick":
          calculateBrick();
          break;

        case "mix":
          calculateMix();
          break;

        case "wall-cover":
          calculateWallCover();
          break;

        case "formwork":
          calculateFormwork();
          break;

        case "boq":
          calculateBOQ();
          break;

        case "bbs":
          calculateBBS();
          break;

        case "structural-concrete":
          calculateStructuralConcrete();
          break;

        case "rate-analysis":
          calculateRateAnalysis();
          break;

        case "foundation":
          calculateFoundation();
          break;

        case "masonry":
          calculateMasonry();
          break;

        case "plaster-paint":
          calculatePlasterPaint();
          break;

        case "road":
          calculateRoad();
          break;

        case "structural-members":
          calculateStructuralMembers();
          break;

        case "retaining-wall":
          calculateRetainingWall();
          break;

        case "culvert":
          calculateCulvert();
          break;

        case "canal":
          calculateCanal();
          break;

        case "gravity-wall":
          calculateGravityWall();
          break;

        case "staircase":
          calculateStaircase();
          break;

        case "advanced-masonry":
          calculateAdvancedMasonry();
          break;

        case "roofing":
          calculateRoofing();
          break;

        case "water-supply":
          calculateWaterSupply();
          break;

        case "drainage-septic":
          calculateDrainageSeptic();
          break;
        
        case "electrical-load":
          calculateElectricalLoad();
          break;
        
        case "hvac":
          calculateHVAC();
          break;
         
        case "solar":
          calculateSolar();
          break;
        
        case "rainwater":
          calculateRainwater();
          break;
         
        case "septic-advanced":
          calculateAdvancedSeptic();
          break;

        case "septic-advanced":
          calculateAdvancedSeptic();
          break;

        case "tiles-ceramics":
          calculateTilesCeramics();
          break;

      }
    });
  });


/* =========================================
   ابزار ۵: حجم خاک‌برداری مستطیلی
   ========================================= */

function calculateExcavation() {
  const length = readCivilNumber("exc-length");
  const width = readCivilNumber("exc-width");
  const depth = readCivilNumber("exc-depth");
  const quantity = readCivilNumber("exc-quantity");

  if (
    !isPositive(length) ||
    !isPositive(width) ||
    !isPositive(depth) ||
    !isPositiveInteger(quantity)
  ) {
    showCivilResult("exc-result", "لطفاً تمام ابعاد را مثبت و تعداد را عدد صحیح مثبت وارد کنید.");
    return;
  }

  const volume = length * width * depth * quantity;

  showCivilResult(
    "exc-result",
    "حجم مجموعی خاک‌برداری: " + civilFormat(volume) + " متر مکعب (m³)"
  );
}

/* =========================================
   ابزار ۶: محاسبه شیب به فیصدی
   ========================================= */

function calculateSlope() {
  const rise = readCivilNumber("slope-rise");
  const run = readCivilNumber("slope-run");

  if (
    !Number.isFinite(rise) ||
    rise < 0 ||
    !isPositive(run)
  ) {
    showCivilResult("slope-result", "تفاوت ارتفاع باید صفر یا مثبت و فاصله افقی باید مثبت باشد.");
    return;
  }

  const slope = (rise / run) * 100;

  showCivilResult(
    "slope-result",
    "شیب: " + civilFormat(slope) + " فیصدی (%)"
  );
}

/* =========================================
   ابزار ۷: تعداد خشت یا بلاک
   ========================================= */

function calculateBrick() {
  const wallLength = readCivilNumber("brick-wall-length");
  const wallHeight = readCivilNumber("brick-wall-height");
  const openingArea = readCivilNumber("brick-opening-area");
  const unitLength = readCivilNumber("brick-unit-length");
  const unitHeight = readCivilNumber("brick-unit-height");
  const joint = readCivilNumber("brick-joint");
  const waste = readCivilNumber("brick-waste");

  if (
    !isPositive(wallLength) ||
    !isPositive(wallHeight) ||
    !Number.isFinite(openingArea) ||
    openingArea < 0 ||
    !isPositive(unitLength) ||
    !isPositive(unitHeight) ||
    !Number.isFinite(joint) ||
    joint < 0 ||
    !Number.isFinite(waste) ||
    waste < 0 ||
    waste > 100
  ) {
    showCivilResult("brick-result", "لطفاً تمام مقادیر را بررسی کنید. ضایعات باید بین صفر تا ۱۰۰ فیصد باشد.");
    return;
  }

  const grossArea = wallLength * wallHeight;
  const netArea = grossArea - openingArea;

  if (netArea <= 0) {
    showCivilResult("brick-result", "مساحت بازشوها باید از مساحت کل دیوار کمتر باشد.");
    return;
  }

  const effectiveLength = (unitLength + joint) / 100;
  const effectiveHeight = (unitHeight + joint) / 100;
  const unitFaceArea = effectiveLength * effectiveHeight;

  const basicCount = netArea / unitFaceArea;
  const finalCount = Math.ceil(basicCount * (1 + waste / 100));

  showCivilResult(
    "brick-result",
    "مساحت خالص دیوار: " + civilFormat(netArea) + " متر مربع\n" +
    "تعداد بدون ضایعات: " + civilFormat(basicCount) + " عدد\n" +
    "تعداد با ضایعات: " + finalCount + " عدد"
  );
}

/* =========================================
   ابزار ۸: برآورد مصالح کانکریت
   ========================================= */

function calculateMix() {
  const volume = readCivilNumber("mix-volume");
  const cement = readCivilNumber("mix-cement");
  const sand = readCivilNumber("mix-sand");
  const gravel = readCivilNumber("mix-gravel");
  const dryFactor = readCivilNumber("mix-dry-factor");
  const bagWeight = readCivilNumber("mix-bag-weight");

  if (
    !isPositive(volume) ||
    !isPositive(cement) ||
    !Number.isFinite(sand) ||
    sand < 0 ||
    !Number.isFinite(gravel) ||
    gravel < 0 ||
    !isPositive(dryFactor) ||
    !isPositive(bagWeight) ||
    cement + sand + gravel <= 0
  ) {
    showCivilResult("mix-result", "لطفاً حجم، نسبت مخلوط، ضریب خشک و وزن بوری را بررسی کنید.");
    return;
  }

  const totalParts = cement + sand + gravel;
  const dryVolume = volume * dryFactor;

  const cementVolume = dryVolume * cement / totalParts;
  const sandVolume = dryVolume * sand / totalParts;
  const gravelVolume = dryVolume * gravel / totalParts;

  const cementDensity = 1440;
  const cementWeight = cementVolume * cementDensity;
  const cementBags = Math.ceil(cementWeight / bagWeight);

  showCivilResult(
    "mix-result",
    "حجم خشک مصالح: " + civilFormat(dryVolume) + " متر مکعب\n" +
    "سمنت: " + civilFormat(cementWeight) + " کیلوگرام، تقریباً " + civilFormat(cementBags, 2) + " بوری\n" +
    "ریگ: " + civilFormat(sandVolume) + " متر مکعب\n" +
    "جغل: " + civilFormat(gravelVolume) + " متر مکعب\n" +
    "نسبت مخلوط: " + cement + " : " + sand + " : " + gravel
  );
}
 
/* =========================================
   ابزار ۹: مساحت و حجم پوشش دیوار
   ========================================= */

function calculateWallCover() {
  const length = readCivilNumber("wc-length");
  const height = readCivilNumber("wc-height");
  const thickness = readCivilNumber("wc-thickness");
  const openings = readCivilNumber("wc-openings");
  const sides = readCivilNumber("wc-sides");

  if (
    !isPositive(length) ||
    !isPositive(height) ||
    !isPositive(thickness) ||
    !Number.isFinite(openings) ||
    openings < 0 ||
    ![1, 2].includes(sides)
  ) {
    showCivilResult("wc-result", "لطفاً تمام مقادیر را درست وارد کنید.");
    return;
  }

  const grossArea = length * height;
  const netArea = grossArea - openings;

  if (netArea <= 0) {
    showCivilResult("wc-result", "مساحت بازشوها باید از مساحت دیوار کمتر باشد.");
    return;
  }

  const totalArea = netArea * sides;
  const volume = totalArea * thickness / 1000;

  showCivilResult(
    "wc-result",
    "مساحت خالص یک سطح: " + civilFormat(netArea) + " m²\n" +
    "مساحت مجموع پوشش: " + civilFormat(totalArea) + " m²\n" +
    "حجم پوشش: " + civilFormat(volume) + " m³"
  );
}

/* =========================================
   ابزار ۱۰: مساحت قالب‌بندی
   ستون: چهار وجه
   تیر: دو طرف و زیر
   سلب: سطح زیرین
   ========================================= */

function calculateFormwork() {
  const cw = readCivilNumber("fw-col-width");
  const cd = readCivilNumber("fw-col-depth");
  const ch = readCivilNumber("fw-col-height");
  const cc = readCivilNumber("fw-col-count");

  const bw = readCivilNumber("fw-beam-width");
  const bd = readCivilNumber("fw-beam-depth");
  const bl = readCivilNumber("fw-beam-length");
  const bc = readCivilNumber("fw-beam-count");

  const sl = readCivilNumber("fw-slab-length");
  const sw = readCivilNumber("fw-slab-width");
  const sc = readCivilNumber("fw-slab-count");

  const anyColumn = [cw, cd, ch].some(v => Number.isFinite(v) && v > 0);
  const anyBeam = [bw, bd, bl].some(v => Number.isFinite(v) && v > 0);
  const anySlab = [sl, sw].some(v => Number.isFinite(v) && v > 0);

  const colValid =
    [cw, cd, ch].every(isPositive) && isPositiveInteger(cc);

  const beamValid =
    [bw, bd, bl].every(isPositive) && isPositiveInteger(bc);

  const slabValid =
    [sl, sw].every(isPositive) && isPositiveInteger(sc);

  if (
    (anyColumn && !colValid) ||
    (anyBeam && !beamValid) ||
    (anySlab && !slabValid)
  ) {
    showCivilResult(
      "formwork-result",
      "لطفاً ابعاد و تعداد هر عضو را کامل و به شکل مثبت وارد کنید."
    );
    return;
  }

  if (!anyColumn && !anyBeam && !anySlab) {
    showCivilResult(
      "formwork-result",
      "حداقل ابعاد یک نوع عضو را وارد کنید."
    );
    return;
  }

  const columnArea = anyColumn
    ? 2 * (cw + cd) * ch * cc
    : 0;

  const beamArea = anyBeam
    ? (2 * bd + bw) * bl * bc
    : 0;

  const slabArea = anySlab
    ? sl * sw * sc
    : 0;

  const total = columnArea + beamArea + slabArea;

  showCivilResult(
    "formwork-result",
    "قالب‌بندی ستون: " + civilFormat(columnArea) + " متر مربع\n" +
    "قالب‌بندی تیر: " + civilFormat(beamArea) + " متر مربع\n" +
    "قالب‌بندی سلب: " + civilFormat(slabArea) + " متر مربع\n" +
    "مجموع قالب‌بندی: " + civilFormat(total) + " متر مربع"
  );
}

/* =========================================
   ابزار ۱۱: جدول مقادیر کار BOQ
   ========================================= */

function calculateBOQ() {
  let total = 0;
  const rows = [];

  for (let i = 1; i <= 3; i++) {
    const descField = document.getElementById("boq-desc-" + i);
    const unitField = document.getElementById("boq-unit-" + i);
    const qtyField = document.getElementById("boq-qty-" + i);
    const rateField = document.getElementById("boq-rate-" + i);

   if (!descField || !unitField || !qtyField || !rateField) {
    showCivilResult("boq-result", "ساختار فیلدهای ردیف " + i + " در HTML کامل نیست.");
    return;
  }

    const description = descField.value.trim();
    const unit = unitField.value.trim();
    const qtyText = qtyField.value.trim();
    const rateText = rateField.value.trim();

    const empty = !description && !unit && !qtyText && !rateText;

    if (empty) continue;

    const qty = readCivilNumber("boq-qty-" + i);
    const rate = readCivilNumber("boq-rate-" + i);

    if (
      !description ||
      !unit ||
      !Number.isFinite(qty) ||
      qty <= 0 ||
      !Number.isFinite(rate) ||
      rate < 0
    ) {
      showCivilResult("boq-result", "ردیف " + i + " ناقص یا نامعتبر است. شرح، واحد، مقدار مثبت و نرخ صفر یا بیشتر لازم است.");
      return;
    }

    const amount = qty * rate;
    total += amount;

    rows.push(
      "ردیف " + i + ": " + description +
      " | مقدار: " + civilFormat(qty) + " " + unit +
      " | نرخ: " + civilFormat(rate) + " AFN" +
      " | قیمت: " + civilFormat(amount) + " AFN"
    );
  }

  if (rows.length === 0) {
    showCivilResult("boq-result", "حداقل یک ردیف کاری را تکمیل کنید.");
    return;
  }

  showCivilResult(
    "boq-result",
    rows.join("\n") + "\n\nجمع کل: " + civilFormat(total) + " افغانی (AFN)"
  );
}

/* =========================================
   ابزار ۱۲: جدول برش و خم سیخ‌گول BBS
   وزن نظری هر متر = قطر² ÷ 162
   ========================================= */

function calculateBBS() {
  const rows = [];
  let totalLength = 0;
  let totalWeight = 0;
  let anyRow = false;

  for (let i = 1; i <= 5; i++) {
    const markField = document.getElementById("bbs-mark-" + i);
    const shapeField = document.getElementById("bbs-shape-" + i);
    const diameterField = document.getElementById("bbs-diameter-" + i);
    const lengthField = document.getElementById("bbs-length-" + i);
    const quantityField = document.getElementById("bbs-quantity-" + i);

   if (!markField || !shapeField || !diameterField || !lengthField || !quantityField) {
    showCivilResult("bbs-result", "ساختار فیلدهای ردیف " + i + " در HTML کامل نیست.");
    return;
  }

    const mark = markField.value.trim();
    const shape = shapeField.value.trim();
    const diameterText = diameterField.value.trim();
    const lengthText = lengthField.value.trim();
    const quantityText = quantityField.value.trim();

    const empty = !mark && !shape && !diameterText && !lengthText && !quantityText;

    if (empty) continue;

    anyRow = true;

    const diameter = readCivilNumber("bbs-diameter-" + i);
    const length = readCivilNumber("bbs-length-" + i);
    const quantity = readCivilNumber("bbs-quantity-" + i);

    if (
      !mark ||
      !Number.isFinite(diameter) || diameter <= 0 ||
      !Number.isFinite(length) || length <= 0 ||
      !isPositiveInteger(quantity)
    ) {
      showCivilResult("bbs-result", "ردیف " + i + " ناقص است. علامت، قطر، طول برش و تعداد را بررسی کنید.");
      return;
    }

    const rowLength = length * quantity;
    const unitWeight = diameter * diameter / 162;
    const rowWeight = rowLength * unitWeight;

    totalLength += rowLength;
    totalWeight += rowWeight;

    rows.push(
      mark + " | " + (shape || "بدون توضیح") +
      " | قطر: " + civilFormat(diameter) + " mm" +
      " | طول مجموعی: " + civilFormat(rowLength) + " m" +
      " | تعداد: " + quantity +
      " | وزن: " + civilFormat(rowWeight) + " kg"
    );
  }

  if (!anyRow) {
    showCivilResult("bbs-result", "حداقل یک ردیف سیخ‌گول را تکمیل کنید.");
    return;
  }

  showCivilResult(
    "bbs-result",
    "جدول برش و خم سیخ‌گول\n\n" +
    rows.join("\n") +
    "\n\nطول مجموعی: " + civilFormat(totalLength) + " متر" +
    "\nوزن مجموعی نظری: " + civilFormat(totalWeight) + " کیلوگرام"
  );
}

// ابزار ۱۳: متره کانکریت اجزای ساختمان
function calculateStructuralConcrete() {
  const groups = [
    { name: "تهداب", ids: ["scf-foundation-l", "scf-foundation-w", "scf-foundation-h", "scf-foundation-n"] },
    { name: "ستون", ids: ["scf-column-l", "scf-column-w", "scf-column-h", "scf-column-n"] },
    { name: "تیر", ids: ["scf-beam-l", "scf-beam-w", "scf-beam-h", "scf-beam-n"] },
    { name: "سلب", ids: ["scf-slab-l", "scf-slab-w", "scf-slab-h", "scf-slab-n"] }
  ];

  let total = 0;
  const lines = [];

  for (const group of groups) {
    const fields = group.ids.map(id => document.getElementById(id));

  if (fields.some(field => !field)) {
    showCivilResult(
    "structural-concrete-result",
    "یکی از فیلدهای مربوط به " + group.name + " در HTML موجود نیست."
    );
    return;
   }

    const values = fields.map(field => readCivilNumber(field.id));

    if (values.every(v => v === 0)) continue;

    if (values.every(v => v === 0)) continue;

    const [a, b, c, n] = values;

    if (![a, b, c].every(isPositive) || !isPositiveInteger(n)) {
      showCivilResult("structural-concrete-result",
        "لطفاً تمام ابعاد و تعداد " + group.name + " را به‌درستی وارد کنید.");
      return;
    }

    const volume = a * b * c * n;
    total += volume;
    lines.push(group.name + ": " + civilFormat(volume) + " متر مکعب");
  }

  if (lines.length === 0) {
    showCivilResult("structural-concrete-result", "حداقل ابعاد یکی از اجزای ساختمان را وارد کنید.");
    return;
  }

  lines.push("حجم مجموعی کانکریت: " + civilFormat(total) + " متر مکعب");
  showCivilResult("structural-concrete-result", lines.join("\n"));
}


// ابزار ۱۴: تحلیل نرخ واحد
function calculateRateAnalysis() {
  const ids = [
    "ra-materials",
    "ra-labour",
    "ra-equipment",
    "ra-transport",
    "ra-overhead",
    "ra-profit"
  ];

  const values = ids.map(readCivilNumber);

  if (values.some(v => !Number.isFinite(v) || v < 0)) {
    showCivilResult("rate-analysis-result", "تمام مصارف و فیصدی‌ها باید عدد صفر یا بزرگ‌تر باشند.");
    return;
  }

  const [materials, labour, equipment, transport, overheadRate, profitRate] = values;

  if (materials + labour + equipment + transport <= 0) {
    showCivilResult("rate-analysis-result", "حداقل یکی از مصارف مستقیم را وارد کنید.");
    return;
  }

  if (overheadRate > 100 || profitRate > 100) {
    showCivilResult("rate-analysis-result", "فیصدی مصارف اضافی و مفاد نباید بیشتر از ۱۰۰ باشد.");
    return;
  }

  const directCost = materials + labour + equipment + transport;
  const overhead = directCost * overheadRate / 100;
  const subtotal = directCost + overhead;
  const profit = subtotal * profitRate / 100;
  const unitRate = subtotal + profit;

  const description = document.getElementById("ra-description").value.trim();
  const unit = document.getElementById("ra-unit").value.trim();

  const safeDescription = description.replace(/[&<>"']/g, char => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
  }[char]));

  const safeUnit = unit.replace(/[&<>"']/g, char => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
  }[char]));

  const lines = [
    "شرح کار: " + (safeDescription || "تعیین نشده"),
    "واحد: " + (safeUnit || "تعیین نشده"),
    "مصارف مستقیم: " + civilFormat(directCost) + " افغانی",
    "مصارف اضافی: " + civilFormat(overhead) + " افغانی",
    "مجموع پس از مصارف اضافی: " + civilFormat(subtotal) + " افغانی",
    "مفاد: " + civilFormat(profit) + " افغانی",
    "نرخ نهایی هر واحد: " + civilFormat(unitRate) + " افغانی"
  ];

   showCivilResult("rate-analysis-result", lines.join("<br>"));
}


// ابزار ۱۵: احجام تهداب و خاک‌برداری
function calculateFoundation() {
  const excavation = [
    "fd-exc-length", "fd-exc-width", "fd-exc-depth", "fd-exc-quantity"
  ].map(readCivilNumber);

  const blinding = [
    "fd-blind-length", "fd-blind-width", "fd-blind-thickness", "fd-blind-quantity"
  ].map(readCivilNumber);

  const footing = [
    "fd-foot-length", "fd-foot-width", "fd-foot-thickness", "fd-foot-quantity"
  ].map(readCivilNumber);

  function validGroup(values, name) {
    const [l, w, h, n] = values;

    if (![l, w, h].every(isPositive) || !isPositiveInteger(n)) {
      showCivilResult("fd-result", "لطفاً طول، عرض، ضخامت یا عمق و تعداد " + name + " را بررسی کنید.");
      return false;
    }
    return true;
  }

  if (!validGroup(excavation, "خاک‌برداری") ||
      !validGroup(blinding, "کانکریت مگر") ||
      !validGroup(footing, "تهداب اصلی")) {
    return;
  }

  const [el, ew, ed, en] = excavation;
  const [bl, bw, bt, bn] = blinding;
  const [fl, fw, ft, fn] = footing;

  const excavationVolume = el * ew * ed * en;
  const blindingVolume = bl * bw * bt * bn;
  const footingVolume = fl * fw * ft * fn;
  const concreteVolume = blindingVolume + footingVolume;

  if (concreteVolume > excavationVolume) {
    showCivilResult("fd-result",
      "حجم کانکریت مگر و تهداب از حجم خاک‌برداری بیشتر است. ابعاد را بررسی کنید.");
    return;
  }

  const backfill = excavationVolume - concreteVolume;

  let formworkArea = 0;
  if (document.getElementById("fd-formwork-option").value === "yes") {
    formworkArea = 2 * (fl + fw) * ft * fn;
  }

  const lines = [
    "حجم خاک‌برداری: " + civilFormat(excavationVolume) + " متر مکعب",
    "حجم کانکریت مگر: " + civilFormat(blindingVolume) + " متر مکعب",
    "حجم کانکریت تهداب اصلی: " + civilFormat(footingVolume) + " متر مکعب",
    "مجموع کانکریت: " + civilFormat(concreteVolume) + " متر مکعب",
    "حجم تقریبی خاک‌پرکنی: " + civilFormat(backfill) + " متر مکعب",
    "مساحت قالب‌بندی جانبی تهداب: " + civilFormat(formworkArea) + " متر مربع"
  ];

  showCivilResult("fd-result", lines.join("\n"));
}


// ابزار ۱۶: دیوارچینی و مصالح
function calculateMasonry() {
  const ids = [
    "wm-length",
    "wm-height",
    "wm-thickness",
    "wm-opening-area",
    "wm-unit-length",
    "wm-unit-height",
    "wm-unit-width",
    "wm-joint",
    "wm-cement-ratio",
    "wm-sand-ratio",
    "wm-dry-factor",
    "wm-waste",
    "wm-bag-weight"
  ];

  const v = ids.map(readCivilNumber);

  if (v.some(x => !Number.isFinite(x) || x < 0)) {
    showCivilResult("wm-result", "لطفاً تمام مقادیر را بررسی کنید. عدد منفی یا نامعتبر پذیرفته نیست.");
    return;
  }

  const [
    wallLength, wallHeight, wallThickness, openings,
    unitLengthCm, unitHeightCm, unitWidthCm, jointCm,
    cementRatio, sandRatio, dryFactor, wasteRate, bagWeight
  ] = v;

  if (![wallLength, wallHeight, wallThickness,
        unitLengthCm, unitHeightCm, unitWidthCm,
        cementRatio, sandRatio, dryFactor, bagWeight].every(isPositive)) {
    showCivilResult("wm-result", "ابعاد دیوار، واحد، نسبت مصالح، ضریب حجم خشک و وزن بوری باید بزرگ‌تر از صفر باشند.");
    return;
  }

  if (cementRatio + sandRatio <= 0 || wasteRate > 100) {
    showCivilResult("wm-result", "نسبت مصالح یا فیصدی ضایعات را بررسی کنید.");
    return;
  }

  const grossArea = wallLength * wallHeight;

  if (openings >= grossArea) {
    showCivilResult("wm-result", "مجموع مساحت بازشوها باید از مساحت دیوار کمتر باشد.");
    return;
  }

  const netArea = grossArea - openings;
  const wallVolume = netArea * wallThickness;

  const unitLength = unitLengthCm / 100;
  const unitHeight = unitHeightCm / 100;
  const unitWidth = unitWidthCm / 100;
  const joint = jointCm / 100;

  if (Math.abs(unitWidth - wallThickness) > 0.01) {
    showCivilResult("wm-result",
      "عرض خشت یا بلاک باید با ضخامت دیوار تقریباً برابر باشد. ابعاد را بررسی کنید.");
    return;
  }

  const moduleArea = (unitLength + joint) * (unitHeight + joint);
  const theoreticalUnits = netArea / moduleArea;
  const requiredUnits = Math.ceil(theoreticalUnits * (1 + wasteRate / 100));

  const unitVolume = unitLength * unitHeight * unitWidth;
  const installedUnitVolume = theoreticalUnits * unitVolume;
  const wetMortarVolume = wallVolume - installedUnitVolume;

  if (wetMortarVolume < 0) {
    showCivilResult("wm-result",
      "حجم واحدهای دیوار از حجم دیوار بیشتر شده است. ابعاد خشت یا بلاک و دیوار را بررسی کنید.");
    return;
  }

  const dryMortarVolume = wetMortarVolume * dryFactor;
  const totalRatio = cementRatio + sandRatio;
  const cementVolume = dryMortarVolume * cementRatio / totalRatio;
  const sandVolume = dryMortarVolume * sandRatio / totalRatio;
  const cementWeight = cementVolume * 1440;
  const cementBags = cementWeight / bagWeight;

  const lines = [
    "مساحت خالص دیوار: " + civilFormat(netArea) + " متر مربع",
    "حجم دیوار: " + civilFormat(wallVolume) + " متر مکعب",
    "تعداد نظری خشت یا بلاک: " + civilFormat(theoreticalUnits, 1),
    "تعداد با احتساب ضایعات: " + requiredUnits + " عدد",
    "حجم تر تقریبی ملات: " + civilFormat(wetMortarVolume) + " متر مکعب",
    "حجم خشک ملات: " + civilFormat(dryMortarVolume) + " متر مکعب",
    "حجم سمنت: " + civilFormat(cementVolume) + " متر مکعب",
    "وزن سمنت: " + civilFormat(cementWeight) + " کیلوگرام",
    "تعداد بوری سمنت: " + civilFormat(cementBags, 2) + " بوری",
    "حجم ریگ: " + civilFormat(sandVolume) + " متر مکعب"
  ];

  showCivilResult("wm-result", lines.join("\n"));
} 

// ابزار ۱۷: پلسترکاری و رنگ‌مالی
function calculatePlasterPaint() {
  const ids = [
    "pc-wall-length",
    "pc-wall-height",
    "pc-wall-openings",
    "pc-ceiling-length",
    "pc-ceiling-width",
    "pc-plaster-thickness",
    "pc-cement-ratio",
    "pc-sand-ratio",
    "pc-dry-factor",
    "pc-paint-coats",
    "pc-paint-coverage",
    "pc-waste"
  ];

  const v = ids.map(readCivilNumber);

  if (v.some(x => !Number.isFinite(x) || x < 0)) {
    showCivilResult("pc-result", "لطفاً تمام مقادیر را بررسی کنید. عدد منفی یا نامعتبر پذیرفته نیست.");
    return;
  }

  const [
    wallLength, wallHeight, openings,
    ceilingLength, ceilingWidth,
    thicknessMm, cementRatio, sandRatio,
    dryFactor, paintCoats, paintCoverage, waste
  ] = v;

  const wallGrossArea = wallLength * wallHeight;

  if (openings > wallGrossArea) {
    showCivilResult("pc-result", "مساحت بازشوها نمی‌تواند از مساحت مجموع دیوار بیشتر باشد.");
    return;
  }

  const wallArea = wallGrossArea - openings;
  const ceilingArea = ceilingLength * ceilingWidth;
  const plasterArea = wallArea + ceilingArea;

  if (plasterArea <= 0) {
    showCivilResult("pc-result", "ابعاد دیوار یا سقف را وارد کنید.");
    return;
  }

  if (!isPositive(thicknessMm) ||
      !isPositive(cementRatio) ||
      !isPositive(sandRatio) ||
      !isPositive(dryFactor) ||
      !isPositiveInteger(paintCoats) ||
      !isPositive(paintCoverage) ||
      waste > 100) {
    showCivilResult("pc-result", "ضخامت، نسبت مصالح، ضریب خشک، تعداد قشرها و پوشش رنگ را بررسی کنید.");
    return;
  }

  const wetMortar = plasterArea * thicknessMm / 1000;
  const dryMortar = wetMortar * dryFactor;
  const ratioTotal = cementRatio + sandRatio;

  const cementVolume = dryMortar * cementRatio / ratioTotal;
  const sandVolume = dryMortar * sandRatio / ratioTotal;
  const cementKg = cementVolume * 1440;
  const cementBags = cementKg / 50;

  const paintLitres = plasterArea * paintCoats / paintCoverage * (1 + waste / 100);

  const lines = [
    "مساحت خالص دیوار: " + civilFormat(wallArea) + " متر مربع",
    "مساحت سقف: " + civilFormat(ceilingArea) + " متر مربع",
    "مجموع مساحت پلستر: " + civilFormat(plasterArea) + " متر مربع",
    "حجم تر ملات: " + civilFormat(wetMortar) + " متر مکعب",
    "حجم خشک ملات: " + civilFormat(dryMortar) + " متر مکعب",
    "حجم سمنت: " + civilFormat(cementVolume) + " متر مکعب",
    "وزن سمنت: " + civilFormat(cementKg) + " کیلوگرام",
    "تعداد بوری سمنت ۵۰ کیلوگرامی: " + civilFormat(cementBags, 2) + " بوری",
    "حجم ریگ: " + civilFormat(sandVolume) + " متر مکعب",
    "رنگ مورد نیاز با ضایعات: " + civilFormat(paintLitres) + " لیتر"
  ];

  showCivilResult("pc-result", lines.join("\n"));
}


// ابزار ۱۸: احجام سرک و پیاده‌رو
function calculateRoad() {
  const ids = [
    "rd-length",
    "rd-width",
    "rd-exc-depth",
    "rd-subgrade",
    "rd-subbase",
    "rd-base",
    "rd-pavement",
    "rd-sidewalk-width",
    "rd-sidewalk-thickness",
    "rd-sidewalk-count",
    "rd-kerb-length",
    "rd-kerb-width",
    "rd-kerb-height"
  ];

  const v = ids.map(readCivilNumber);

  if (v.some(x => !Number.isFinite(x) || x < 0)) {
    showCivilResult("rd-result", "مقادیر باید صفر یا بزرگ‌تر باشند.");
    return;
  }

  const [
    length, width, excavationDepth,
    subgrade, subbase, base, pavement,
    sidewalkWidth, sidewalkThickness, sidewalkCount,
    kerbLength, kerbWidth, kerbHeight
  ] = v;

  if (![length, width, excavationDepth].every(isPositive)) {
    showCivilResult("rd-result", "طول، عرض و عمق خاک‌برداری سرک باید بزرگ‌تر از صفر باشند.");
    return;
  }

  if (subgrade + subbase + base + pavement > excavationDepth) {
    showCivilResult("rd-result", "مجموع ضخامت لایه‌های سرک از عمق خاک‌برداری بیشتر است. مقادیر را بررسی کنید.");
    return;
  }

  const roadArea = length * width;
  const excavationVolume = roadArea * excavationDepth;
  const subgradeVolume = roadArea * subgrade;
  const subbaseVolume = roadArea * subbase;
  const baseVolume = roadArea * base;
  const pavementVolume = roadArea * pavement;

  let sidewalkVolume = 0;

  if (sidewalkWidth > 0 || sidewalkThickness > 0) {
    if (!isPositive(sidewalkWidth) ||
        !isPositive(sidewalkThickness) ||
        !isPositiveInteger(sidewalkCount)) {
      showCivilResult("rd-result", "عرض، ضخامت و تعداد پیاده‌رو را بررسی کنید.");
      return;
    }

    sidewalkVolume = length * sidewalkWidth * sidewalkThickness * sidewalkCount;
  }

  let kerbVolume = 0;

  if (kerbLength > 0 || kerbWidth > 0 || kerbHeight > 0) {
    if (![kerbLength, kerbWidth, kerbHeight].every(isPositive)) {
      showCivilResult("rd-result", "ابعاد جدول کنار سرک باید همگی بزرگ‌تر از صفر باشند.");
      return;
    }

    kerbVolume = kerbLength * kerbWidth * kerbHeight;
  }

  const totalLayers = subgradeVolume + subbaseVolume + baseVolume + pavementVolume;

  const lines = [
    "مساحت سرک: " + civilFormat(roadArea) + " متر مربع",
    "حجم خاک‌برداری: " + civilFormat(excavationVolume) + " متر مکعب",
    "حجم لایه بستر: " + civilFormat(subgradeVolume) + " متر مکعب",
    "حجم لایه تحت‌اساس: " + civilFormat(subbaseVolume) + " متر مکعب",
    "حجم لایه اساس: " + civilFormat(baseVolume) + " متر مکعب",
    "حجم فرش سرک: " + civilFormat(pavementVolume) + " متر مکعب",
    "مجموع حجم لایه‌های سرک: " + civilFormat(totalLayers) + " متر مکعب",
    "حجم پیاده‌روها: " + civilFormat(sidewalkVolume) + " متر مکعب",
    "حجم جدول کنار سرک: " + civilFormat(kerbVolume) + " متر مکعب"
  ];

  showCivilResult("rd-result", lines.join("\n"));
}


// ابزار ۱۹: کانکریت، قالب‌بندی و سیخ گول اعضای سازه‌ای
function calculateStructuralMembers() {
  const groups = [
    {
      name: "ستون",
      ids: ["st-col-width", "st-col-depth", "st-col-height", "st-col-count", "st-col-steel"],
      type: "column"
    },
    {
      name: "تیر",
      ids: ["st-beam-width", "st-beam-depth", "st-beam-length", "st-beam-count", "st-beam-steel"],
      type: "beam"
    },
    {
      name: "سلب",
      ids: ["st-slab-length", "st-slab-width", "st-slab-thickness", "st-slab-count", "st-slab-steel"],
      type: "slab"
    }
  ];

  let totalConcrete = 0;
  let totalFormwork = 0;
  let totalSteel = 0;
  const lines = [];

  for (const group of groups) {
    const values = group.ids.map(readCivilNumber);

    if (values.every(x => x === 0)) continue;

    const [a, b, c, count, steelRate] = values;

    if (![a, b, c].every(isPositive) ||
        !isPositiveInteger(count) ||
        !Number.isFinite(steelRate) ||
        steelRate < 0) {
      showCivilResult("st-result", "ابعاد، تعداد یا مقدار سیخ گول " + group.name + " را بررسی کنید.");
      return;
    }

    let concrete = 0;
    let formwork = 0;

    if (group.type === "column") {
      concrete = a * b * c * count;
      formwork = 2 * (a + b) * c * count;
    } else if (group.type === "beam") {
      concrete = a * b * c * count;
      formwork = (2 * b + a) * c * count;
    } else if (group.type === "slab") {
      concrete = a * b * c * count;
      formwork = a * b * count;
    }

    const steel = concrete * steelRate;

    totalConcrete += concrete;
    totalFormwork += formwork;
    totalSteel += steel;

    lines.push(
      group.name +
      " — کانکریت: " + civilFormat(concrete) + " متر مکعب" +
      "؛ قالب‌بندی: " + civilFormat(formwork) + " متر مربع" +
      "؛ سیخ گول: " + civilFormat(steel) + " کیلوگرام"
    );
  }

  if (lines.length === 0) {
    showCivilResult("st-result", "ابعاد حداقل یکی از اعضای سازه‌ای را وارد کنید.");
    return;
  }

  lines.push("مجموع کانکریت: " + civilFormat(totalConcrete) + " متر مکعب");
  lines.push("مجموع قالب‌بندی: " + civilFormat(totalFormwork) + " متر مربع");
  lines.push("مجموع سیخ گول تقریبی: " + civilFormat(totalSteel) + " کیلوگرام");

  showCivilResult("st-result", lines.join("\n"));
}


// ابزار ۲۰: دیوار استنادی کانکریتی
function calculateRetainingWall() {
  const ids = [
    "rw-length",
    "rw-height",
    "rw-top-thickness",
    "rw-bottom-thickness",
    "rw-base-width",
    "rw-base-thickness",
    "rw-exc-width",
    "rw-exc-depth",
    "rw-steel-rate"
  ];

  const v = ids.map(readCivilNumber);

  if (v.some(x => !Number.isFinite(x) || x < 0)) {
    showCivilResult("rw-result", "مقادیر باید صفر یا بزرگ‌تر باشند.");
    return;
  }

  const [
    length, height, topThickness, bottomThickness,
    baseWidth, baseThickness, excavationWidth,
    excavationDepth, steelRate
  ] = v;

  if (![length, height, topThickness, bottomThickness,
        baseWidth, baseThickness, excavationWidth, excavationDepth].every(isPositive)) {
    showCivilResult("rw-result", "تمام ابعاد دیوار، تهداب و خاک‌برداری باید بزرگ‌تر از صفر باشند.");
    return;
  }

  if (topThickness > bottomThickness) {
    showCivilResult("rw-result", "ضخامت بالای دیوار نباید از ضخامت پایین آن بیشتر باشد.");
    return;
  }

  if (baseWidth < bottomThickness) {
    showCivilResult("rw-result", "عرض تهداب باید حداقل برابر با ضخامت پایین بدنه دیوار باشد.");
    return;
  }

  if (excavationWidth < baseWidth ||
      excavationDepth < height + baseThickness) {
    showCivilResult("rw-result", "عرض یا عمق خاک‌برداری برای ابعاد دیوار و تهداب کافی نیست.");
    return;
  }

  const wallCrossSection = ((topThickness + bottomThickness) / 2) * height;
  const wallVolume = wallCrossSection * length;
  const footingVolume = baseWidth * baseThickness * length;
  const totalConcrete = wallVolume + footingVolume;

  const excavationVolume = excavationWidth * excavationDepth * length;

  if (excavationVolume < totalConcrete) {
    showCivilResult("rw-result", "حجم خاک‌برداری از حجم کانکریت کمتر است. ابعاد را بررسی کنید.");
    return;
  }

  const backfillVolume = excavationVolume - totalConcrete;
  const steelWeight = totalConcrete * steelRate;

  let formworkArea = 0;

  if (document.getElementById("rw-formwork").value === "yes") {
    const stemFormwork = 2 * length * height;
    const footingSideFormwork = 2 * length * baseThickness;
    formworkArea = stemFormwork + footingSideFormwork;
  }

  const lines = [
    "حجم بدنه دیوار: " + civilFormat(wallVolume) + " متر مکعب",
    "حجم کانکریت تهداب: " + civilFormat(footingVolume) + " متر مکعب",
    "مجموع کانکریت: " + civilFormat(totalConcrete) + " متر مکعب",
    "حجم خاک‌برداری: " + civilFormat(excavationVolume) + " متر مکعب",
    "حجم تقریبی خاک‌پرکنی: " + civilFormat(backfillVolume) + " متر مکعب",
    "وزن تقریبی سیخ گول: " + civilFormat(steelWeight) + " کیلوگرام",
    "مساحت تقریبی قالب‌بندی: " + civilFormat(formworkArea) + " متر مربع"
  ];

  showCivilResult("rw-result", lines.join("\n"));
} 

// ابزار ۲۱: پلچک یا آب‌گذر مستطیلی
function calculateCulvert() {
  const ids = [
    "cv-length",
    "cv-width",
    "cv-height",
    "cv-base-thickness",
    "cv-top-thickness",
    "cv-wall-thickness",
    "cv-end-thickness",
    "cv-end-count",
    "cv-exc-width",
    "cv-exc-depth",
    "cv-steel-rate"
  ];

  const v = ids.map(readCivilNumber);

  if (v.some(x => !Number.isFinite(x) || x < 0)) {
    showCivilResult("cv-result", "تمام مقادیر باید صفر یا بزرگ‌تر باشند.");
    return;
  }

  const [
    length, width, height,
    baseThickness, topThickness, wallThickness,
    endThickness, endCount,
    excavationWidth, excavationDepth, steelRate
  ] = v;

  if (![length, width, height, baseThickness, topThickness,
        wallThickness, excavationWidth, excavationDepth].every(isPositive)) {
    showCivilResult("cv-result", "طول، ابعاد داخلی، ضخامت‌ها و ابعاد خاک‌برداری باید بزرگ‌تر از صفر باشند.");
    return;
  }

  if (!isPositiveInteger(endCount) || steelRate < 0) {
    showCivilResult("cv-result", "تعداد دیوارهای انتهایی یا مقدار سیخ گول را بررسی کنید.");
    return;
  }

  const outerWidth = width + 2 * wallThickness;
  const baseVolume = outerWidth * length * baseThickness;
  const topVolume = outerWidth * length * topThickness;
  const sideWallsVolume = 2 * wallThickness * height * length;

  // دیوارهای انتهایی در این برآورد فقط فضای خالص داخلی را پر می‌کنند.
  const endWallsVolume =
  endCount * endThickness * outerWidth *
  (height + baseThickness + topThickness);

  const totalConcrete = baseVolume + topVolume +
    sideWallsVolume + endWallsVolume;

  const excavationVolume = excavationWidth * excavationDepth * length;

  if (excavationWidth < outerWidth ||
      excavationDepth < height + baseThickness + topThickness) {
    showCivilResult("cv-result", "ابعاد خاک‌برداری برای مقطع بیرونی آب‌گذر کافی نیست.");
    return;
  }

  if (excavationVolume < totalConcrete) {
    showCivilResult("cv-result", "حجم خاک‌برداری از حجم کانکریت کمتر است. ابعاد را بررسی کنید.");
    return;
  }

  const steelWeight = totalConcrete * steelRate;
  const backfill = excavationVolume - totalConcrete;

  const lines = [
    "حجم کف آب‌گذر: " + civilFormat(baseVolume) + " متر مکعب",
    "حجم سقف آب‌گذر: " + civilFormat(topVolume) + " متر مکعب",
    "حجم دیوارهای جانبی: " + civilFormat(sideWallsVolume) + " متر مکعب",
    "حجم دیوارهای انتهایی: " + civilFormat(endWallsVolume) + " متر مکعب",
    "مجموع کانکریت: " + civilFormat(totalConcrete) + " متر مکعب",
    "حجم خاک‌برداری: " + civilFormat(excavationVolume) + " متر مکعب",
    "خاک‌پرکنی تقریبی: " + civilFormat(backfill) + " متر مکعب",
    "وزن تقریبی سیخ گول: " + civilFormat(steelWeight) + " کیلوگرام"
  ];

  showCivilResult("cv-result", lines.join("\n"));
}


// ابزار ۲۲: کانال آبیاری و زهکشی
function calculateCanal() {
  const ids = [
    "ch-length",
    "ch-bottom-width",
    "ch-height",
    "ch-side-slope",
    "ch-floor-thickness",
    "ch-wall-thickness",
    "ch-exc-extra",
    "ch-exc-depth-extra",
    "ch-steel-rate"
  ];

  const v = ids.map(readCivilNumber);

  if (v.some(x => !Number.isFinite(x) || x < 0)) {
    showCivilResult("ch-result", "مقادیر باید صفر یا بزرگ‌تر باشند.");
    return;
  }

  const [
    length, bottomWidth, height, sideSlope,
    floorThickness, wallThickness,
    excavationExtra, excavationDepthExtra, steelRate
  ] = v;

  const sectionType = document.getElementById("ch-section-type").value;

  if (![length, bottomWidth, height, floorThickness,
        wallThickness].every(isPositive)) {
    showCivilResult("ch-result", "طول، عرض کف، ارتفاع و ضخامت پوشش باید بزرگ‌تر از صفر باشند.");
    return;
  }

  if (sectionType === "trapezoid" && sideSlope < 0) {
    showCivilResult("ch-result", "شیب جانبی را بررسی کنید.");
    return;
  }

  if (sectionType === "rectangular" && sideSlope !== 0) {
    // در مقطع مستطیلی، شیب جانبی در محاسبه استفاده نمی‌شود.
  }

  const z = sectionType === "trapezoid" ? sideSlope : 0;
  const sideLength = Math.sqrt(height * height + (z * height) ** 2);

  const outerBottomWidth = bottomWidth + 2 * z * height;
  const floorVolume = outerBottomWidth * floorThickness * length;
  const wallCrossSection =
  wallThickness * (height + (z * height) / 2);

  const wallVolume = 2 * wallCrossSection * length;
  const totalConcrete = floorVolume + wallVolume;

  const outerTopWidth = outerBottomWidth + 2 * wallThickness;
  const excavationWidth = outerTopWidth + 2 * excavationExtra;
  const excavationDepth = height + floorThickness + excavationDepthExtra;

  const excavationVolume = excavationWidth * excavationDepth * length;

  if (excavationWidth <= 0 || excavationDepth <= 0 ||
      excavationExtra < 0 || excavationDepthExtra < 0) {
    showCivilResult("ch-result", "ابعاد خاک‌برداری را بررسی کنید.");
    return;
  }

  if (excavationVolume < totalConcrete) {
    showCivilResult("ch-result", "حجم خاک‌برداری از حجم کانکریت کمتر است. ابعاد را بررسی کنید.");
    return;
  }

  const steelWeight = totalConcrete * steelRate;

  let formworkArea = 0;

  if (document.getElementById("ch-formwork").value === "yes") {
    formworkArea = length * (bottomWidth + 2 * sideLength);
  }

  const lines = [
    "عرض بیرونی کف مقطع: " + civilFormat(outerBottomWidth) + " متر",
    "عرض بیرونی بالای مقطع: " + civilFormat(outerTopWidth) + " متر",
    "طول هر دیواره مایل: " + civilFormat(sideLength) + " متر",
    "حجم کانکریت کف: " + civilFormat(floorVolume) + " متر مکعب",
    "حجم کانکریت دیواره‌ها: " + civilFormat(wallVolume) + " متر مکعب",
    "مجموع کانکریت: " + civilFormat(totalConcrete) + " متر مکعب",
    "حجم خاک‌برداری: " + civilFormat(excavationVolume) + " متر مکعب",
    "خاک‌پرکنی تقریبی: " + civilFormat(excavationVolume - totalConcrete) + " متر مکعب",
    "وزن تقریبی سیخ گول: " + civilFormat(steelWeight) + " کیلوگرام",
    "مساحت تقریبی سطح داخلی کانال: " + civilFormat(formworkArea) + " متر مربع"
  ];

  showCivilResult("ch-result", lines.join("\n"));
}


// ابزار ۲۳: دیوار استنادی ثقلی
function calculateGravityWall() {
  const ids = [
    "gw-length",
    "gw-height",
    "gw-top-width",
    "gw-bottom-width",
    "gw-mortar",
    "gw-stone-factor",
    "gw-exc-width",
    "gw-exc-depth"
  ];

  const v = ids.map(readCivilNumber);

  if (v.some(x => !Number.isFinite(x) || x < 0)) {
    showCivilResult("gw-result", "مقادیر باید صفر یا بزرگ‌تر باشند.");
    return;
  }

  const [
    length, height, topWidth, bottomWidth,
    mortarPercent, stoneFactor,
    excavationWidth, excavationDepth
  ] = v;

  if (![length, height, topWidth, bottomWidth,
        excavationWidth, excavationDepth].every(isPositive)) {
    showCivilResult("gw-result", "ابعاد دیوار و خاک‌برداری باید بزرگ‌تر از صفر باشند.");
    return;
  }

  if (topWidth > bottomWidth) {
    showCivilResult("gw-result", "عرض بالای دیوار نباید از عرض پایین آن بیشتر باشد.");
    return;
  }

  if (mortarPercent > 100 || !isPositive(stoneFactor)) {
    showCivilResult("gw-result", "فیصدی ملات یا ضریب تهیه سنگ را بررسی کنید.");
    return;
  }

  const wallVolume = ((topWidth + bottomWidth) / 2) * height * length;
  const excavationVolume = excavationWidth * excavationDepth * length;

  if (excavationWidth < bottomWidth || excavationDepth < height) {
    showCivilResult("gw-result", "ابعاد خاک‌برداری برای مقطع دیوار کافی نیست.");
    return;
  }

  if (excavationVolume < wallVolume) {
    showCivilResult("gw-result", "حجم خاک‌برداری از حجم دیوار کمتر است. ابعاد را بررسی کنید.");
    return;
  }

  const material = document.getElementById("gw-material").value;
  let stoneVolume = 0;
  let mortarVolume = 0;
  let concreteVolume = 0;

  if (material === "stone") {
    mortarVolume = wallVolume * mortarPercent / 100;
    stoneVolume = (wallVolume - mortarVolume) * stoneFactor;
  } else {
    concreteVolume = wallVolume;
  }

  const backfillVolume = excavationVolume - wallVolume;

  let formworkArea = 0;

  if (document.getElementById("gw-formwork").value === "yes") {
    formworkArea = 2 * length * height;
  }

  const lines = [
    "حجم مجموعی دیوار: " + civilFormat(wallVolume) + " متر مکعب"
  ];

  if (material === "stone") {
    lines.push("حجم ملات در دیوار: " + civilFormat(mortarVolume) + " متر مکعب");
    lines.push("حجم سنگ با ضریب تهیه: " + civilFormat(stoneVolume) + " متر مکعب");
    lines.push("ضریب تهیه سنگ: " + civilFormat(stoneFactor));
  } else {
    lines.push("حجم کانکریت مورد نیاز: " + civilFormat(concreteVolume) + " متر مکعب");
  }

  lines.push(
    "حجم خاک‌برداری: " + civilFormat(excavationVolume) + " متر مکعب",
    "خاک‌پرکنی تقریبی: " + civilFormat(backfillVolume) + " متر مکعب",
    "مساحت تقریبی قالب‌بندی دو طرف: " + civilFormat(formworkArea) + " متر مربع"
  );

  showCivilResult("gw-result", lines.join("\n"));
}


// ابزار ۲۴: محاسبه پلکان کانکریتی
function calculateStaircase() {
  const ids = [
    "sc-total-rise",
    "sc-riser-count",
    "sc-tread-depth",
    "sc-width",
    "sc-waist-thickness",
    "sc-steel-rate"
  ];

  const v = ids.map(readCivilNumber);

  if (v.some(x => !Number.isFinite(x) || x < 0)) {
    showCivilResult("sc-result", "مقادیر باید صفر یا بزرگ‌تر باشند.");
    return;
  }

  const [
    totalRise, riserCount, treadDepth,
    width, waistThickness, steelRate
  ] = v;

  if (!isPositive(totalRise) ||
      !isPositiveInteger(riserCount) ||
      !isPositive(treadDepth) ||
      !isPositive(width) ||
      !isPositive(waistThickness) ||
      steelRate < 0) {
    showCivilResult("sc-result", "ارتفاع، تعداد پله‌ها، عمق کف، عرض و ضخامت دال را بررسی کنید.");
    return;
  }

  if (riserCount < 2) {
    showCivilResult("sc-result", "برای محاسبه این پلکان حداقل دو ارتفاع پله وارد کنید.");
    return;
  }

  const riserHeight = totalRise / riserCount;
  const treadCount = riserCount - 1;
  const totalRun = treadCount * treadDepth;
  const slopeLength = Math.sqrt(totalRise ** 2 + totalRun ** 2);

  const waistVolume = width * waistThickness * slopeLength;

  const stepWedgeVolume =
    width * 0.5 * riserHeight * treadDepth * treadCount;

  const totalConcrete = waistVolume + stepWedgeVolume;

  const soffitArea = width * slopeLength;
  const riserFormworkArea = width * riserHeight * treadCount;
  const totalFormwork = soffitArea + riserFormworkArea;

  const steelWeight = totalConcrete * steelRate;

  const lines = [
    "ارتفاع هر پله: " + civilFormat(riserHeight) + " متر",
    "تعداد کف پله‌ها: " + treadCount + " عدد",
    "طول افقی مجموعی: " + civilFormat(totalRun) + " متر",
    "طول شیب پلکان: " + civilFormat(slopeLength) + " متر",
    "حجم دال مایل پلکان: " + civilFormat(waistVolume) + " متر مکعب",
    "حجم قسمت پله‌ای: " + civilFormat(stepWedgeVolume) + " متر مکعب",
    "مجموع کانکریت: " + civilFormat(totalConcrete) + " متر مکعب",
    "قالب‌بندی زیر دال: " + civilFormat(soffitArea) + " متر مربع",
    "قالب‌بندی پیشانی پله‌ها: " + civilFormat(riserFormworkArea) + " متر مربع",
    "مجموع قالب‌بندی تقریبی: " + civilFormat(totalFormwork) + " متر مربع",
    "وزن تخمینی سیخ گول: " + civilFormat(steelWeight) + " کیلوگرام"
  ];

  showCivilResult("sc-result", lines.join("\n"));
} 

// ابزار 25: محاسبه پیشرفته دیوار خشت و بلاک
function calculateAdvancedMasonry() {
  const length = readCivilNumber("amw-length");
  const height = readCivilNumber("amw-height");
  const thickness = readCivilNumber("amw-thickness");
  const openings = readCivilNumber("amw-opening-area");
  const unitLength = readCivilNumber("amw-unit-length");
  const unitHeight = readCivilNumber("amw-unit-height");
  const unitWidth = readCivilNumber("amw-unit-width");
  const joint = readCivilNumber("amw-joint");
  const cementRatio = readCivilNumber("amw-cement-ratio");
  const sandRatio = readCivilNumber("amw-sand-ratio");
  const dryFactor = readCivilNumber("amw-dry-factor");
  const waste = readCivilNumber("amw-waste");
  const bagWeight = readCivilNumber("amw-bag-weight");

  const values = [
    length, height, thickness, openings, unitLength,
    unitHeight, unitWidth, joint, cementRatio,
    sandRatio, dryFactor, waste, bagWeight
  ];

  if (
    values.some(v => !Number.isFinite(v)) ||
    length <= 0 || height <= 0 || thickness <= 0 ||
    openings < 0 || unitLength <= 0 || unitHeight <= 0 ||
    unitWidth <= 0 || joint < 0 ||
    cementRatio <= 0 || sandRatio <= 0 ||
    dryFactor <= 0 || waste < 0 || bagWeight <= 0
  ) {
    showCivilResult("amw-result", "لطفاً تمام مقادیر را درست وارد کنید.");
    return;
  }

  if (openings >= length * height) {
    showCivilResult("amw-result", "مساحت بازشوها باید کمتر از مساحت کل دیوار باشد.");
    return;
  }

  if (Math.abs(unitWidth - thickness) > 0.02) {
    showCivilResult("amw-result", "عرض خشت یا بلاک باید تقریباً با ضخامت دیوار برابر باشد.");
    return;
  }

  const netArea = length * height - openings;
  const wallVolume = netArea * thickness;

  const unitFaceArea =
    (unitLength + joint) * (unitHeight + joint);

  const theoreticalUnits = netArea / unitFaceArea;

  const requiredUnits = Math.ceil(theoreticalUnits);

  const unitsWithWaste = Math.ceil(
    requiredUnits * (1 + waste / 100)
   );

  const unitVolume = unitLength * unitHeight * unitWidth;

   // حجم بلاک‌ها بر اساس تعداد نظری و ابعاد بیرونی بلاک
  const unitsVolume = theoreticalUnits * unitVolume;

  const wetMortar = Math.max(0, wallVolume - unitsVolume);
  const dryMortar = wetMortar * dryFactor;

  const totalRatio = cementRatio + sandRatio;
  const cementVolume = dryMortar * cementRatio / totalRatio;
  const sandVolume = dryMortar * sandRatio / totalRatio;

  const cementKg = cementVolume * 1440;
  const cementBags = cementKg / bagWeight;

  showCivilResult("amw-result", `
    <strong>نتیجهٔ محاسبه:</strong><br>
    مساحت خالص دیوار: ${civilFormat(netArea)} متر مربع<br>
    حجم دیوار: ${civilFormat(wallVolume)} متر مکعب<br>
    تعداد خشت یا بلاک بدون ضایعات: ${civilFormat(requiredUnits, 0)} عدد<br>
    تعداد با ضایعات: ${civilFormat(unitsWithWaste, 0)} عدد<br>
    حجم تر ملات: ${civilFormat(wetMortar)} متر مکعب<br>
    حجم خشک ملات: ${civilFormat(dryMortar)} متر مکعب<br>
    سمنت: ${civilFormat(cementKg)} کیلوگرام<br>
    تعداد بوجی سمنت: ${civilFormat(cementBags)} بوجی<br>
    ریگ: ${civilFormat(sandVolume)} متر مکعب
  `);
}

// ابزار 26: محاسبه مساحت و پوشش بام
function calculateRoofing() {
  const type = document.getElementById("rf-type").value;
  const length = readCivilNumber("rf-length");
  const width = readCivilNumber("rf-width");
  const rise = readCivilNumber("rf-rise");
  const coverWidth = readCivilNumber("rf-cover-width");
  const coverLength = readCivilNumber("rf-cover-length");
  const waste = readCivilNumber("rf-waste");

  const values = [
    length, width, rise, coverWidth, coverLength, waste
  ];

  if (
    values.some(v => !Number.isFinite(v)) ||
    length <= 0 || width <= 0 || rise < 0 ||
    coverWidth <= 0 || coverLength <= 0 || waste < 0
  ) {
    showCivilResult("rf-result", "لطفاً تمام مقادیر را درست وارد کنید.");
    return;
  }

  if (!["gable", "shed"].includes(type)) {
    showCivilResult("rf-result", "نوع بام معتبر نیست.");
    return;
  }

  const horizontalRun = type === "gable" ? width / 2 : width;

  const slopeLength = Math.sqrt(
    horizontalRun ** 2 + rise ** 2
  );

  const numberOfSlopes = type === "gable" ? 2 : 1;

  const roofArea = length * slopeLength * numberOfSlopes;

  const sheetsAcross = Math.ceil(length / coverWidth);
  const coursesAlongSlope = Math.ceil(slopeLength / coverLength);

  const basicSheets =
    sheetsAcross * coursesAlongSlope * numberOfSlopes;

  const sheetsWithWaste = Math.ceil(
    basicSheets * (1 + waste / 100)
  );

  showCivilResult("rf-result", `
    <strong>نتیجهٔ محاسبه:</strong><br>
    طول شیب بام: ${civilFormat(slopeLength)} متر<br>
    تعداد سطوح شیب‌دار: ${numberOfSlopes}<br>
    مساحت مجموع بام: ${civilFormat(roofArea)} متر مربع<br>
    تعداد ورق بدون ضایعات: ${civilFormat(basicSheets, 0)} عدد<br>
    تعداد ورق با ضایعات: ${civilFormat(sheetsWithWaste, 0)} عدد<br>
    فیصدی ضایعات: ${civilFormat(waste)} فیصد
  `);
}

// ابزار 27: محاسبه سیستم آب رسانی
function calculateWaterSupply() {
  const people = readCivilNumber("ws-people");
  const consumption = readCivilNumber("ws-consumption");
  const reserveDays = readCivilNumber("ws-reserve-days");
  const supplyHours = readCivilNumber("ws-supply-hours");
  const peakFactor = readCivilNumber("ws-peak-factor");
  const velocity = readCivilNumber("ws-water-velocity");

  const tankType = document.getElementById("ws-tank-type").value;

  let tankVolume = 0;
  let tankTypeName = "";

  if (
    !Number.isInteger(people) || people <= 0 ||
    !Number.isFinite(consumption) || consumption <= 0 ||
    !Number.isFinite(reserveDays) || reserveDays <= 0 ||
    !Number.isFinite(supplyHours) || supplyHours <= 0 ||
    supplyHours > 24 ||
    !Number.isFinite(peakFactor) || peakFactor <= 0 ||
    !Number.isFinite(velocity) || velocity <= 0
  ) {
    showCivilResult("ws-result", "لطفاً تمام مقادیر عمومی را درست وارد کنید.");
    return;
  }

  if (tankType === "cylinder") {
    const diameter = readCivilNumber("ws-tank-diameter");
    const height = readCivilNumber("ws-tank-height");

    if (
      !Number.isFinite(diameter) || diameter <= 0 ||
      !Number.isFinite(height) || height <= 0
    ) {
      showCivilResult("ws-result", "قطر و ارتفاع تانکر استوانه‌ای باید بزرگ‌تر از صفر باشد.");
      return;
    }

    tankVolume =
      Math.PI * (diameter / 2) ** 2 * height * 1000;

    tankTypeName = "استوانه‌ای";

  } else if (tankType === "rectangular") {
    const length = readCivilNumber("ws-tank-length");
    const width = readCivilNumber("ws-tank-width");
    const height = readCivilNumber("ws-rect-height");

    if (
      !Number.isFinite(length) || length <= 0 ||
      !Number.isFinite(width) || width <= 0 ||
      !Number.isFinite(height) || height <= 0
    ) {
      showCivilResult("ws-result", "طول، عرض و ارتفاع تانکر مستطیلی باید بزرگ‌تر از صفر باشد.");
      return;
    }

    tankVolume = length * width * height * 1000;

    tankTypeName = "مستطیلی";

  } else if (tankType === "cube") {
    const side = readCivilNumber("ws-cube-side");

    if (!Number.isFinite(side) || side <= 0) {
      showCivilResult("ws-result", "طول ضلع تانکر مکعبی باید بزرگ‌تر از صفر باشد.");
      return;
    }

    tankVolume = side ** 3 * 1000;

    tankTypeName = "مکعبی";

  } else {
    showCivilResult("ws-result", "نوع تانکر انتخاب‌شده معتبر نیست.");
    return;
  }

  const dailyDemand = people * consumption;
  const requiredStorage = dailyDemand * reserveDays;

  const flowLitresPerSecond =
    dailyDemand / (supplyHours * 3600);

  const peakFlow = flowLitresPerSecond * peakFactor;

  const flowCubicMetresPerSecond = peakFlow / 1000;

  const theoreticalDiameter =
    Math.sqrt(
      (4 * flowCubicMetresPerSecond) /
      (Math.PI * velocity)
    ) * 1000;

  const storageDifference = tankVolume - requiredStorage;

  const storageStatus = storageDifference >= 0
    ? "ظرفیت تانکر برای ذخیرهٔ مورد نیاز کافی است."
    : "ظرفیت تانکر از ذخیرهٔ مورد نیاز کمتر است.";

  showCivilResult("ws-result", `
    <strong>نتیجهٔ محاسبه:</strong><br>
    نوع تانکر: ${tankTypeName}<br>
    مصرف روزانهٔ آب: ${civilFormat(dailyDemand)} لیتر<br>
    ظرفیت ذخیرهٔ مورد نیاز: ${civilFormat(requiredStorage)} لیتر<br>
    حجم هندسی تانکر: ${civilFormat(tankVolume)} لیتر<br>
    تفاوت ظرفیت تانکر با ذخیرهٔ مورد نیاز:
    ${civilFormat(storageDifference)} لیتر<br>
    <strong>${storageStatus}</strong><br>
    جریان متوسط تأمین آب: ${civilFormat(flowLitresPerSecond)} لیتر در ثانیه<br>
    جریان اوج فرضی: ${civilFormat(peakFlow)} لیتر در ثانیه<br>
    قطر نظری پایپ: ${civilFormat(theoreticalDiameter)} میلی‌متر
  `);
}

// ابزار 28: محاسبه فاضلاب و سپتیک مقدماتی
function calculateDrainageSeptic() {
  const people = readCivilNumber("dr-people");
  const waterUse = readCivilNumber("dr-water-use");
  const wasteFactor = readCivilNumber("dr-waste-factor");

  const septicLength = readCivilNumber("dr-septic-length");
  const septicWidth = readCivilNumber("dr-septic-width");
  const septicDepth = readCivilNumber("dr-septic-depth");

  const pitDiameter = readCivilNumber("dr-pit-diameter");
  const pitDepth = readCivilNumber("dr-pit-depth");

  const pipeLength = readCivilNumber("dr-pipe-length");
  const startLevel = readCivilNumber("dr-start-level");
  const endLevel = readCivilNumber("dr-end-level");

  const flow = readCivilNumber("dr-flow");
  const velocity = readCivilNumber("dr-velocity");

  const trenchLength = readCivilNumber("dr-trench-length");
  const trenchWidth = readCivilNumber("dr-trench-width");
  const trenchDepth = readCivilNumber("dr-trench-depth");

  const values = [
    people, waterUse, wasteFactor,
    septicLength, septicWidth, septicDepth,
    pitDiameter, pitDepth,
    pipeLength, startLevel, endLevel,
    flow, velocity,
    trenchLength, trenchWidth, trenchDepth
  ];

  if (
    values.some(v => !Number.isFinite(v)) ||
    !Number.isInteger(people) || people <= 0 ||
    waterUse <= 0 || wasteFactor <= 0 || wasteFactor > 1 ||
    septicLength <= 0 || septicWidth <= 0 || septicDepth <= 0 ||
    pitDiameter <= 0 || pitDepth <= 0 ||
    pipeLength <= 0 || startLevel <= endLevel ||
    flow <= 0 || velocity <= 0 ||
    trenchLength <= 0 || trenchWidth <= 0 || trenchDepth <= 0
  ) {
    showCivilResult("dr-result", "لطفاً تمام مقادیر را درست وارد کنید. ارتفاع آغاز پایپ باید از ارتفاع پایان آن بیشتر باشد.");
    return;
  }

  const dailyWastewater =
    people * waterUse * wasteFactor;

  const septicVolume =
    septicLength * septicWidth * septicDepth;

  const pitVolume =
    Math.PI * (pitDiameter / 2) ** 2 * pitDepth;

  const levelDifference = startLevel - endLevel;

  const pipeGradient =
    (levelDifference / pipeLength) * 100;

  const flowCubicMetresPerSecond = flow / 1000;

  const theoreticalPipeDiameter =
    Math.sqrt(
      (4 * flowCubicMetresPerSecond) /
      (Math.PI * velocity)
    ) * 1000;

  const trenchVolume =
    trenchLength * trenchWidth * trenchDepth;

  showCivilResult("dr-result", `
    <strong>نتیجهٔ محاسبه:</strong><br>
    فاضلاب روزانه: ${civilFormat(dailyWastewater)} لیتر<br>
    حجم هندسی تانکر سپتیک: ${civilFormat(septicVolume)} متر مکعب<br>
    حجم هندسی چاه جذبی: ${civilFormat(pitVolume)} متر مکعب<br>
    تفاوت ارتفاع پایپ: ${civilFormat(levelDifference)} متر<br>
    شیب پایپ: ${civilFormat(pipeGradient)} فیصد<br>
    قطر نظری پایپ: ${civilFormat(theoreticalPipeDiameter)} میلی‌متر<br>
    حجم خاک‌برداری کانال پایپ: ${civilFormat(trenchVolume)} متر مکعب
  `);
}

// ابزار 29: محاسبه بار برقی ساختمان
function calculateElectricalLoad() {

  const watts = [];
  const counts = [];

  for (let i = 1; i <= 6; i++) {
    watts.push(readCivilNumber(`el-watt-${i}`));
    counts.push(readCivilNumber(`el-count-${i}`));
  }

  const demandFactor = readCivilNumber("el-demand-factor");
  const powerFactor = readCivilNumber("el-power-factor");
  const singleVoltage = readCivilNumber("el-single-voltage");
  const threeVoltage = readCivilNumber("el-three-voltage");
  const generatorReserve = readCivilNumber("el-generator-reserve");

  const values = [
    ...watts,
    ...counts,
    demandFactor,
    powerFactor,
    singleVoltage,
    threeVoltage,
    generatorReserve
  ];

  if (
    values.some(v => !Number.isFinite(v)) ||
    watts.some(v => v < 0) ||
    counts.some(v => !Number.isInteger(v) || v < 0) ||
    demandFactor <= 0 || demandFactor > 1 ||
    powerFactor <= 0 || powerFactor > 1 ||
    singleVoltage <= 0 ||
    threeVoltage <= 0 ||
    generatorReserve < 0
  ) {
    showCivilResult("el-result", "لطفاً تمام مقادیر را درست وارد کنید.");
    return;
  }

  let installedLoad = 0;

  for (let i = 0; i < 6; i++) {
    installedLoad += watts[i] * counts[i];
  }

  if (installedLoad <= 0) {
    showCivilResult("el-result", "حداقل یک وسیلهٔ برقی با توان بیشتر از صفر وارد کنید.");
    return;
  }

  const demandLoad = installedLoad * demandFactor;

  const apparentPower = demandLoad / powerFactor;

  const singlePhaseCurrent =
    (apparentPower * 1000) / singleVoltage;

  const threePhaseCurrent =
    (apparentPower * 1000) /
    (Math.sqrt(3) * threeVoltage);

  const generatorCapacity =
    apparentPower * (1 + generatorReserve / 100);

  showCivilResult("el-result", `
    <strong>نتیجهٔ محاسبه:</strong><br>

    مجموع بار نصب‌شده:
    ${civilFormat(installedLoad)} وات<br>

    بار مورد نیاز پس از تطبیق ضریب تقاضا:
    ${civilFormat(demandLoad)} وات<br>

    ظرفیت ظاهری مورد نیاز:
    ${civilFormat(apparentPower)} کیلوولت‌آمپر (kVA)<br>

    جریان تقریبی برق تک‌فاز:
    ${civilFormat(singlePhaseCurrent)} امپیر<br>

    جریان تقریبی برق سه‌فاز:
    ${civilFormat(threePhaseCurrent)} امپیر<br>

    ظرفیت پیشنهادی ابتدایی جنراتور با ذخیرهٔ اضافی:
    ${civilFormat(generatorCapacity)} کیلوولت‌آمپر (kVA)
  `);
}

// ابزار 30: محاسبه بار سرمایشی ساختمان
function calculateHVAC() {
  const length = readCivilNumber("hv-length");
  const width = readCivilNumber("hv-width");
  const height = readCivilNumber("hv-height");
  const coolingFactor = readCivilNumber("hv-cooling-factor");
  const people = readCivilNumber("hv-people");
  const personLoad = readCivilNumber("hv-person-load");
  const equipmentLoad = readCivilNumber("hv-equipment");
  const reserve = readCivilNumber("hv-reserve");

  const values = [
    length, width, height, coolingFactor,
    people, personLoad, equipmentLoad, reserve
  ];

  if (
    values.some(v => !Number.isFinite(v)) ||
    length <= 0 || width <= 0 || height <= 0 ||
    coolingFactor <= 0 ||
    !Number.isInteger(people) || people < 0 ||
    personLoad < 0 || equipmentLoad < 0 ||
    reserve < 0
  ) {
    showCivilResult("hv-result", "لطفاً تمام مقادیر را درست وارد کنید.");
    return;
  }

  const floorArea = length * width;
  const roomVolume = floorArea * height;

  const roomLoad = floorArea * coolingFactor;
  const peopleLoad = people * personLoad;
  const subtotal = roomLoad + peopleLoad + equipmentLoad;

  const totalLoad = subtotal * (1 + reserve / 100);

  const btuPerHour = totalLoad * 3.412142;
  const refrigerationTon = totalLoad / 3516.853;

  showCivilResult("hv-result", `
    <strong>نتیجهٔ محاسبه:</strong><br>
    مساحت کف اتاق: ${civilFormat(floorArea)} متر مربع<br>
    حجم اتاق: ${civilFormat(roomVolume)} متر مکعب<br>
    بار ابتدایی مساحت اتاق: ${civilFormat(roomLoad)} وات<br>
    بار حرارتی افراد: ${civilFormat(peopleLoad)} وات<br>
    بار حرارتی وسایل برقی: ${civilFormat(equipmentLoad)} وات<br>
    بار سرمایشی پیش از ذخیره: ${civilFormat(subtotal)} وات<br>
    بار سرمایشی نهایی با ذخیره: ${civilFormat(totalLoad)} وات<br>
    ظرفیت سرمایشی: ${civilFormat(btuPerHour)} BTU/h<br>
    ظرفیت تقریبی: ${civilFormat(refrigerationTon)} تُن تبرید (TR)
  `);
}

// ابزار 31: محاسبه ابتدایی سیستم سولر
function calculateSolar() {
  const watts = [];
  const counts = [];
  const hours = [];

  for (let i = 1; i <= 6; i++) {
    watts.push(readCivilNumber(`sp-watt-${i}`));
    counts.push(readCivilNumber(`sp-count-${i}`));
    hours.push(readCivilNumber(`sp-hours-${i}`));
  }

  const sunHours = readCivilNumber("sp-sun-hours");
  const performance = readCivilNumber("sp-performance");
  const panelWatt = readCivilNumber("sp-panel-watt");
  const batteryVoltage = readCivilNumber("sp-battery-voltage");
  const autonomy = readCivilNumber("sp-autonomy");
  const dod = readCivilNumber("sp-dod");
  const batteryEfficiency = readCivilNumber("sp-battery-efficiency");
  const inverterEfficiency = readCivilNumber("sp-inverter-efficiency");
  const demandFactor = readCivilNumber("sp-demand-factor");
  const powerFactor = readCivilNumber("sp-load-pf");
  const inverterReserve = readCivilNumber("sp-inverter-reserve");
  const controllerReserve = readCivilNumber("sp-controller-reserve");

  const values = [
    ...watts, ...counts, ...hours,
    sunHours, performance, panelWatt, batteryVoltage,
    autonomy, dod, batteryEfficiency, inverterEfficiency,
    demandFactor, powerFactor, inverterReserve,
    controllerReserve
  ];

  if (
    values.some(v => !Number.isFinite(v)) ||
    watts.some(v => v < 0) ||
    counts.some(v => !Number.isInteger(v) || v < 0) ||
    hours.some(v => v < 0) ||
    !watts.some((v, i) => v > 0 && counts[i] > 0 && hours[i] > 0) ||
    sunHours <= 0 ||
    performance <= 0 || performance > 1 ||
    panelWatt <= 0 ||
    batteryVoltage <= 0 ||
    autonomy <= 0 ||
    dod <= 0 || dod > 1 ||
    batteryEfficiency <= 0 || batteryEfficiency > 1 ||
    inverterEfficiency <= 0 || inverterEfficiency > 1 ||
    demandFactor <= 0 || demandFactor > 1 ||
    powerFactor <= 0 || powerFactor > 1 ||
    inverterReserve < 0 ||
    controllerReserve < 0
  ) {
    showCivilResult("sp-result", "لطفاً تمام مقادیر را درست وارد کنید.");
    return;
  }

  let dailyEnergy = 0;
  let connectedLoad = 0;

  for (let i = 0; i < 6; i++) {
    dailyEnergy += watts[i] * counts[i] * hours[i];
    connectedLoad += watts[i] * counts[i];
  }

  if (dailyEnergy <= 0 || connectedLoad <= 0) {
    showCivilResult("sp-result", "مجموع مصرف انرژی و بار وسایل باید بیشتر از صفر باشد.");
    return;
  }

  const peakLoad = connectedLoad * demandFactor;

  const requiredPV = dailyEnergy / (sunHours * performance);
  const panelCount = Math.ceil(requiredPV / panelWatt);
  const actualPV = panelCount * panelWatt;

  const batteryWh =
    (dailyEnergy * autonomy) /
    (dod * batteryEfficiency * inverterEfficiency);

  const batteryAh = batteryWh / batteryVoltage;

  const inverterKVA =
    (peakLoad / powerFactor / 1000) *
    (1 + inverterReserve / 100);

  const controllerCurrent =
    (actualPV / batteryVoltage) *
    (1 + controllerReserve / 100);

  showCivilResult("sp-result", `
    <strong>نتیجهٔ محاسبه:</strong><br>
    انرژی مصرفی روزانه: ${civilFormat(dailyEnergy)} وات‌ساعت (Wh)<br>
    مجموع بار نصب‌شده: ${civilFormat(connectedLoad)} وات<br>
    بار هم‌زمان مورد نیاز: ${civilFormat(peakLoad)} وات<br>
    ظرفیت ابتدایی مورد نیاز پنل‌ها: ${civilFormat(requiredPV)} وات<br>
    تعداد پنل‌های ${civilFormat(panelWatt)} وات: ${panelCount} عدد<br>
    ظرفیت مجموع پنل‌های انتخاب‌شده: ${civilFormat(actualPV)} وات<br>
    ظرفیت اسمی مورد نیاز بطری‌ها: ${civilFormat(batteryWh / 1000)} کیلووات‌ساعت (kWh)<br>
    ظرفیت بطری‌ها در ولتاژ ${civilFormat(batteryVoltage)} ولت: ${civilFormat(batteryAh)} امپیر‌ساعت (Ah)<br>
    ظرفیت ابتدایی انورتر: ${civilFormat(inverterKVA)} کیلوولت‌آمپر (kVA)<br>
    جریان تقریبی کنترولر شارژ: ${civilFormat(controllerCurrent)} امپیر
  `);
}

// ابزار 32: محاسبه جمع آوری آب باران
function calculateRainwater() {
  const length = readCivilNumber("rh-length");
  const width = readCivilNumber("rh-width");
  const coefficient = readCivilNumber("rh-coefficient");
  const rainfall = readCivilNumber("rh-rainfall");
  const firstFlush = readCivilNumber("rh-first-flush");
  const tankCapacity = readCivilNumber("rh-tank-capacity");
  const currentWater = readCivilNumber("rh-current-water");
  const dailyUse = readCivilNumber("rh-daily-use");

  const values = [
    length, width, coefficient, rainfall, firstFlush,
    tankCapacity, currentWater, dailyUse
  ];

  if (
    values.some(v => !Number.isFinite(v)) ||
    length <= 0 || width <= 0 ||
    coefficient <= 0 || coefficient > 1 ||
    rainfall < 0 || firstFlush < 0 ||
    firstFlush > rainfall ||
    tankCapacity <= 0 ||
    currentWater < 0 ||
    currentWater > tankCapacity ||
    dailyUse <= 0
  ) {
    showCivilResult("rh-result", "لطفاً تمام مقادیر را درست وارد کنید.");
    return;
  }

  const roofArea = length * width;

  // هر یک میلی‌متر بارندگی بر یک متر مربع برابر یک لیتر آب است.
  const grossRainwater = roofArea * rainfall;
  const firstFlushWater = roofArea * firstFlush;

  const effectiveRainfall = rainfall - firstFlush;
  const collectedWater =
    roofArea * effectiveRainfall * coefficient;

  const availableSpace = tankCapacity - currentWater;
  const storedWater = Math.min(collectedWater, availableSpace);
  const overflow = Math.max(0, collectedWater - availableSpace);

  const finalWater = currentWater + storedWater;
  const supplyDays = finalWater / dailyUse;

  showCivilResult("rh-result", `
    <strong>نتیجهٔ محاسبه:</strong><br>
    مساحت بام: ${civilFormat(roofArea)} متر مربع<br>
    حجم ابتدایی آب باران پیش از کسر ضایعات: ${civilFormat(grossRainwater)} لیتر<br>
    مقدار آب دورریختنی ابتدایی: ${civilFormat(firstFlushWater)} لیتر<br>
    مقدار بارندگی مؤثر: ${civilFormat(effectiveRainfall)} میلی‌متر<br>
    آب قابل جمع‌آوری پس از تطبیق ضریب: ${civilFormat(collectedWater)} لیتر<br>
    ظرفیت خالی ذخیره‌گاه: ${civilFormat(availableSpace)} لیتر<br>
    مقدار آب ذخیره‌شده از بارندگی: ${civilFormat(storedWater)} لیتر<br>
    مقدار آب سرریز: ${civilFormat(overflow)} لیتر<br>
    مجموع آب موجود پس از بارندگی: ${civilFormat(finalWater)} لیتر<br>
    مدت کفایت آب با مصرف روزانهٔ تعیین‌شده: ${civilFormat(supplyDays)} روز
  `);
}

// ابزار 33: محاسبه پیشرفته سپتیک تانک
function calculateAdvancedSeptic() {
  const people = readCivilNumber("sx-people");
  const wastewater = readCivilNumber("sx-wastewater");
  const retention = readCivilNumber("sx-retention");
  const sludgeRate = readCivilNumber("sx-sludge-rate");
  const cleaningYears = readCivilNumber("sx-cleaning-years");
  const liquidDepth = readCivilNumber("sx-liquid-depth");
  const lengthRatio = readCivilNumber("sx-length-ratio");

  const values = [
    people, wastewater, retention, sludgeRate,
    cleaningYears, liquidDepth, lengthRatio
  ];

  if (
    values.some(v => !Number.isFinite(v)) ||
    !Number.isInteger(people) || people <= 0 ||
    wastewater <= 0 ||
    retention <= 0 ||
    sludgeRate < 0 ||
    cleaningYears <= 0 ||
    liquidDepth <= 0 ||
    lengthRatio <= 0
  ) {
    showCivilResult("sx-result", "لطفاً تمام مقادیر را درست وارد کنید.");
    return;
  }

  // حجم مایع مورد نیاز برای زمان ماند فاضلاب
  const liquidVolume =
    (people * wastewater * retention) / 1000;

  // حجم ذخیره برای انباشت لجن
  const sludgeVolume =
    (people * sludgeRate * cleaningYears) / 1000;

  // مجموع حجم مفید مورد نیاز
  const totalVolume = liquidVolume + sludgeVolume;

  // محاسبه مساحت پلان مخزن
  const planArea = totalVolume / liquidDepth;

  // نسبت طول به عرض
  const width = Math.sqrt(planArea / lengthRatio);
  const length = width * lengthRatio;

  showCivilResult("sx-result", `
    <strong>نتیجهٔ محاسبه:</strong><br>
    تعداد استفاده‌کنندگان: ${people} نفر<br>
    تولید فاضلاب روزانه: ${civilFormat(people * wastewater)} لیتر<br>
    حجم مایع مورد نیاز برای زمان ماند: ${civilFormat(liquidVolume)} متر مکعب<br>
    حجم ذخیره برای انباشت لجن: ${civilFormat(sludgeVolume)} متر مکعب<br>
    مجموع حجم مفید مخزن: ${civilFormat(totalVolume)} متر مکعب<br>
    عمق مفید مایع: ${civilFormat(liquidDepth)} متر<br>
    مساحت پلان مخزن: ${civilFormat(planArea)} متر مربع<br>
    عرض داخلی ابتدایی مخزن: ${civilFormat(width)} متر<br>
    طول داخلی ابتدایی مخزن: ${civilFormat(length)} متر
  `);
}

// ابزار شماره ۳۴: محاسبه تخنیکی کاشی و سرامیک
function calculateTilesCeramics() {
  const floorLength = readCivilNumber("tile-floor-length");
  const floorWidth = readCivilNumber("tile-floor-width");

  const wallGrossArea = readCivilNumber("tile-wall-area");
  const openingsArea = readCivilNumber("tile-openings-area");

  const skirtingLength = readCivilNumber("tile-skirting-length");
  const skirtingHeight = readCivilNumber("tile-skirting-height");

  const tileLengthCm = readCivilNumber("tile-length");
  const tileWidthCm = readCivilNumber("tile-width");

  const jointWidth = readCivilNumber("tile-joint");
  const wastagePercent = readCivilNumber("tile-wastage");
  const boxCoverage = readCivilNumber("tile-box-coverage");

  const adhesiveRate = readCivilNumber("tile-adhesive-rate");
  const groutDepth = readCivilNumber("tile-grout-depth");
  const groutDensity = readCivilNumber("tile-grout-density");

  const values = [
    floorLength, floorWidth,
    wallGrossArea, openingsArea,
    skirtingLength, skirtingHeight,
    tileLengthCm, tileWidthCm,
    jointWidth, wastagePercent, boxCoverage,
    adhesiveRate, groutDepth, groutDensity
  ];

  if (!values.every(Number.isFinite)) {
    showCivilResult("tile-ceramics-result",
      "لطفاً تمام خانه‌ها را با ارقام معتبر تکمیل کنید.");
    return;
  }

  if (
    floorLength < 0 || floorWidth < 0 ||
    wallGrossArea < 0 || openingsArea < 0 ||
    skirtingLength < 0 || skirtingHeight < 0 ||
    tileLengthCm <= 0 || tileWidthCm <= 0 ||
    jointWidth < 0 || wastagePercent < 0 ||
    boxCoverage <= 0 || adhesiveRate < 0 ||
    groutDepth < 0 || groutDensity <= 0
  ) {
    showCivilResult("tile-ceramics-result",
      "ابعاد کاشی، مساحت کارتن و چگالی مواد باید مثبت باشند. سایر مقادیر نباید منفی باشند.");
    return;
  }

  if (openingsArea > wallGrossArea) {
    showCivilResult("tile-ceramics-result",
      "مساحت دروازه‌ها و کلکین‌ها نمی‌تواند از مساحت ناخالص دیوارها بیشتر باشد.");
    return;
  }

  if (
    (skirtingLength > 0 && skirtingHeight <= 0) ||
    (skirtingHeight > 0 && skirtingLength <= 0)
  ) {
    showCivilResult("tile-ceramics-result",
      "برای محاسبهٔ قرنیز، هم طول و هم ارتفاع آن را وارد کنید.");
    return;
  }

  // ۱. محاسبه مساحت کف
  const floorArea = floorLength * floorWidth;

  // ۲. محاسبه مساحت خالص دیوار
  const netWallArea = wallGrossArea - openingsArea;

  // ۳. محاسبه مساحت قرنیز
  const skirtingArea = skirtingLength * skirtingHeight;

  // ۴. مجموع مساحت کاشی‌کاری
  const totalArea = floorArea + netWallArea + skirtingArea;

  if (totalArea <= 0) {
    showCivilResult("tile-ceramics-result",
      "مجموع مساحت کاشی‌کاری باید بیشتر از صفر باشد.");
    return;
  }

  // ۵. تبدیل اندازه کاشی از سانتی‌متر به متر
  const tileLengthM = tileLengthCm / 100;
  const tileWidthM = tileWidthCm / 100;

  const tileArea = tileLengthM * tileWidthM;

  // ۶. محاسبه تعداد کاشی با درنظرگرفتن ضایعات
  const areaWithWastage =
    totalArea * (1 + wastagePercent / 100);

  const theoreticalTileCount = areaWithWastage / tileArea;
  const tileCount = Math.ceil(theoreticalTileCount);

  // ۷. محاسبه تعداد کارتن
  const boxCount = Math.ceil(areaWithWastage / boxCoverage);
  const purchasedArea = boxCount * boxCoverage;

  // ۸. محاسبه مقدار چسپ کاشی
  const adhesiveQuantity = totalArea * adhesiveRate;

  // ۹. محاسبه تقریبی مواد بندکشی
  // ابعاد کاشی به میلی‌متر است.
  // فرمول تقریبی: ((L+W)/(L×W)) × بند × عمق × چگالی
  const tileLengthMm = tileLengthCm * 10;
  const tileWidthMm = tileWidthCm * 10;

  const groutKgPerM2 =
    ((tileLengthMm + tileWidthMm) /
    (tileLengthMm * tileWidthMm)) *
    jointWidth *
    groutDepth *
    groutDensity;

  const groutQuantity = groutKgPerM2 * totalArea;

  const result = `
    <h4>نتایج محاسبهٔ کاشی و سرامیک</h4>

    <p><strong>۱. مساحت‌ها:</strong></p>
    <ul>
      <li>مساحت کف: ${civilFormat(floorArea)} متر مربع</li>
      <li>مساحت ناخالص دیوار: ${civilFormat(wallGrossArea)} متر مربع</li>
      <li>مساحت بازشوها: ${civilFormat(openingsArea)} متر مربع</li>
      <li>مساحت خالص دیوار: ${civilFormat(netWallArea)} متر مربع</li>
      <li>مساحت قرنیز: ${civilFormat(skirtingArea)} متر مربع</li>
      <li><strong>مجموع مساحت کاشی‌کاری: ${civilFormat(totalArea)} متر مربع</strong></li>
    </ul>

    <p><strong>۲. مقدار کاشی:</strong></p>
    <ul>
      <li>مساحت یک کاشی: ${civilFormat(tileArea, 4)} متر مربع</li>
      <li>مساحت با ضایعات ${civilFormat(wastagePercent)} فیصد: ${civilFormat(areaWithWastage)} متر مربع</li>
      <li>تعداد نظری کاشی: ${civilFormat(theoreticalTileCount, 2)} قطعه</li>
      <li><strong>تعداد کاشی مورد نیاز: ${tileCount} قطعه</strong></li>
      <li>مساحت پوشش کارتن‌ها: ${civilFormat(purchasedArea)} متر مربع</li>
      <li><strong>تعداد کارتن مورد نیاز: ${boxCount} کارتن</strong></li>
    </ul>

    <p><strong>۳. مواد نصب:</strong></p>
    <ul>
      <li>چسپ کاشی: ${civilFormat(adhesiveQuantity, 2)} کیلوگرام</li>
      <li>مصرف تقریبی مواد بندکشی: ${civilFormat(groutKgPerM2, 3)} کیلوگرام در متر مربع</li>
      <li><strong>مجموع مواد بندکشی: ${civilFormat(groutQuantity, 2)} کیلوگرام</strong></li>
    </ul>

    <p>
      <strong>توجه:</strong>
      مقدار چسپ بر اساس نرخ مصرف واردشده محاسبه شده است.
      مقدار بندکشی نیز یک برآورد هندسی است و برای خرید نهایی باید
      با مشخصات تولیدکننده و شرایط واقعی نصب تطبیق داده شود.
    </p>
  `;

  showCivilResult("tile-ceramics-result", result);
}


  /* درج سال جاری در پایین صفحه */
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* پشتیبانی از صفحات دارای شناسه year */
  const oldYearElement = document.getElementById("year");

  if (oldYearElement) {
    oldYearElement.textContent = new Date().getFullYear();
  }

});
