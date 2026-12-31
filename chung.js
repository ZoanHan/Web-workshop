// Tệp tải nằm ở mục Releases của chính kho GitHub này, nên địa chỉ tự suy ra được. Dùng tên miền riêng thì điền KHO.
const BAN = "v0.1.4.2";
const KHO = ""; // ví dụ "ten-tai-khoan/ten-kho"
const chu = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i)?.[1];
const kho = KHO || (chu ? `${chu}/${location.pathname.split("/")[1] || location.hostname}` : "");
const bao = document.getElementById("bao");
for (const a of document.querySelectorAll(".tai[data-tep]")) {
  if (kho) a.href = `https://github.com/${kho}/releases/download/${BAN}/${a.dataset.tep}`;
  else a.setAttribute("aria-disabled", "true");
  a.addEventListener("click", (e) => {
    const mac = a.dataset.may === "mac";
    if (tab.win) chon(mac ? "mac" : "win");
    if (kho) bao.textContent = "Đang tải. Trong lúc chờ, xem các bước mở ở ngay bên dưới.";
    else { e.preventDefault(); bao.textContent = "Nút tải chạy được khi trang này đã đăng lên GitHub Pages."; }
  });
}
const tab = { win: document.getElementById("t-win"), mac: document.getElementById("t-mac") };
function chon(m) {
  for (const k of ["win", "mac"]) {
    tab[k].setAttribute("aria-selected", String(k === m));
    tab[k].tabIndex = k === m ? 0 : -1;
    document.getElementById(`b-${k}`).hidden = k !== m;
  }
}
if (tab.win) for (const k of ["win", "mac"]) {
  tab[k].addEventListener("click", () => chon(k));
  tab[k].addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const m = k === "win" ? "mac" : "win";
    chon(m); tab[m].focus();
  });
}
const may = /Mac/.test(navigator.platform) && navigator.maxTouchPoints < 2 ? "mac" : /Win/.test(navigator.platform) ? "win" : "";
if (tab.win) {
  if (may) { document.getElementById(may).classList.add("cua-ban"); chon(may); }
  else for (const k of ["win", "mac"]) document.getElementById(k).classList.add("cua-ban");
}
// Trang chủ: một nút, đúng máy đang xem. Điện thoại hay máy khác thì nút dẫn tới trang Tải về.
const nut = document.getElementById("nut-tai");
if (nut && may) {
  const tep = { win: ["Workshop-0.1.4.2-cai-dat.exe", "Tải cho Windows"], mac: ["Workshop-0.1.4.2-mac-chip-apple.tar.gz", "Tải cho Mac chip Apple"] }[may];
  nut.textContent = tep[1];
  document.getElementById("ghi-may").textContent = may === "mac" ? "Bản 0.1.4.2, 52 MB, bản thử. Cần chip M1 trở lên." : "Bản 0.1.4.2, 24 MB. Cần Windows 10 bản 1809 trở lên.";
  nut.href = `tai-ve.html?tai=${may}#cai`; // trang đó tự tải, và có sẵn các bước cài
}
const muon = new URLSearchParams(location.search).get("tai");
if (tab.win && (muon === "win" || muon === "mac")) {
  chon(muon);
  if (kho) {
    bao.textContent = "Đang tải. Không thấy gì thì bấm lại nút tải ở trên.";
    location.href = document.querySelector(`.tai[data-may="${muon}"]`).href;
  }
  history.replaceState(null, "", "tai-ve.html#cai"); // tải lại trang thì không tải tệp lần nữa
}

// Có tệp anh/qr-ung-ho.png thì mới hiện mục ủng hộ. Xóa tệp đó là mục tự ẩn.
const loiUngHo = document.getElementById("loi-ung-ho");
if (loiUngHo) {
  const qr = new Image();
  qr.onload = () => {
    loiUngHo.hidden = false;
    const cho = document.getElementById("anh-qr");
    if (cho) {
      cho.src = qr.src;
      document.getElementById("qr").hidden = false;
      document.getElementById("chua-mo").hidden = true;
    }
  };
  qr.src = "anh/qr-ung-ho.png";
}
