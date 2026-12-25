#!/usr/bin/env node
/* Ghép hồ sơ AM vào bộ trang mẫu KẾT NỐI SỐ và xuất ra thư mục _site để GitHub Pages đưa lên.
   GitHub Actions tự chạy tệp này mỗi khi kho có thay đổi (.github/workflows/dung-trang.yml).
   Đầu vào: tệp ho-so-am*.json ở thư mục gốc của kho (tải ở trang bộ mẫu, mục "Tải tệp hồ sơ").
   Không gửi dữ liệu đi đâu; chỉ đọc hồ sơ, thay thông tin, ghi ra _site. */
import fs from "node:fs"; import path from "node:path";

const GOC = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const RA = path.join(GOC, "_site");
const ra = (k, v) => { if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `${k}=${v}\n`); };
const dung = m => { console.error("::error::" + m); process.exit(1); };

const MA_GIU = {
  tenMien: "https://kns-ten-mien.invalid", host: "kns-ten-mien.invalid",
  dienThoai: "0909000001", tammi: "0909000002", email: "am.email@kns-thay-the.invalid",
  diaBan: "KNSDIABAN", donVi: "KNSDONVI", benKiemSoat: "KNSBENKIEMSOAT",
  diemNhan: "https://kns-diem-nhan.invalid/exec", anh: "assets/am/chan-dung.jpg", qr: "assets/am/qr-tammi.png"
};

/* 1. Tìm hồ sơ */
const tep = fs.readdirSync(GOC).filter(f => /^ho-so-am.*\.json$/i.test(f)).sort((a, b) => fs.statSync(path.join(GOC, b)).mtimeMs - fs.statSync(path.join(GOC, a)).mtimeMs)[0];
if (!tep) { console.log("Chưa có tệp ho-so-am.json. Tải tệp hồ sơ lên kho để dựng trang."); ra("co", "0"); process.exit(0); }
let hs; try { const t = fs.readFileSync(path.join(GOC, tep), "utf8"); hs = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)); } catch (e) { dung("Tệp " + tep + " không đọc được: " + e.message); }
if (hs.loai !== "ho-so-am-kns") dung("Tệp " + tep + " không phải hồ sơ AM KẾT NỐI SỐ.");
if (!hs.dongY) dung("Hồ sơ chưa đánh dấu đồng ý đưa thông tin lên trang.");

/* 2. Kiểm từng ô. Chỉ nhận ký tự an toàn để không phá mã trang */
const chu = s => String(s == null ? "" : s).normalize("NFC").replace(/[^\p{L}\p{M}\p{N} ,.\-()/]/gu, " ").replace(/\s+/g, " ").trim();
const v = {
  dienThoai: String(hs.dienThoai || "").replace(/\D/g, ""), tammi: String(hs.tammi || "").replace(/\D/g, ""),
  email: String(hs.email || "").trim(), diaBan: chu(hs.diaBan).slice(0, 80), donVi: chu(hs.donVi).slice(0, 80),
  diemNhan: String(hs.diemNhan || "").trim()
};
v.tammi = v.tammi || v.dienThoai;
if (!/^0\d{9}$/.test(v.dienThoai)) dung("Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0.");
if (!/^0\d{9}$/.test(v.tammi)) dung("Số Tammi phải gồm 10 chữ số.");
if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v.email)) dung("Email chưa đúng.");
if (!v.diaBan || !v.donVi) dung("Thiếu địa bàn hoặc đơn vị.");
if (v.diemNhan && !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{20,}\/exec$/.test(v.diemNhan)) dung("Địa chỉ máy chủ nhận đăng ký phải có dạng https://script.google.com/macros/s/.../exec");

/* 3. Tên miền: tài khoản GitHub (kho tên <tài khoản>.github.io) hoặc tên miền riêng trong hồ sơ */
const chu_kho = (process.env.GITHUB_REPOSITORY_OWNER || "").toLowerCase(), kho = (process.env.GITHUB_REPOSITORY || "").split("/")[1] || "";
let host = String(hs.tenMienRieng || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
if (host && !/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(host)) dung("Tên miền riêng chưa đúng: " + host);
if (!host) {
  if (!chu_kho) dung("Không xác định được tài khoản GitHub.");
  if (kho.toLowerCase() !== chu_kho + ".github.io") dung(`Tên kho phải là ${chu_kho}.github.io (đang là ${kho}). Vào Settings của kho, đổi Repository name.`);
  host = chu_kho + ".github.io";
}
if (hs.github && chu_kho && String(hs.github).toLowerCase() !== chu_kho) dung(`Tên tài khoản GitHub trong hồ sơ (${hs.github}) khác tài khoản của kho (${chu_kho}). Điền lại phiếu với tên ${chu_kho}, tải tệp hồ sơ mới lên.`);
const tenMien = "https://" + host;
const benKiemSoat = `Người phụ trách tư vấn của trang ${host} (điện thoại ${v.dienThoai}, email ${v.email})`;

/* 4. Ảnh */
const docAnh = (u, ten, batBuoc) => {
  if (!u) { if (batBuoc) dung("Hồ sơ thiếu " + ten + "."); return null; }
  const m = /^data:image\/(jpeg|png);base64,([A-Za-z0-9+/=]+)$/.exec(u); if (!m) dung(ten + " không đúng định dạng JPG/PNG.");
  const b = Buffer.from(m[2], "base64"); if (b.length > 2 * 1024 * 1024) dung(ten + " quá lớn.");
  const dung_dau = m[1] === "png" ? b.slice(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) : b[0] === 0xFF && b[1] === 0xD8;
  if (!dung_dau) dung(ten + " hỏng."); return { b, duoi: m[1] === "png" ? ".png" : ".jpg" };
};
const anh = docAnh(hs.anh, "ảnh chân dung", false), qr = docAnh(hs.qr, "ảnh mã QR Tammi", true);
const chiaSe = docAnh(hs.anhChiaSe, "ảnh chia sẻ link", true), dauBG = docAnh(hs.dauTrangBaoGia, "ảnh đầu báo giá", true);

/* 5. Chép bộ mẫu, chọn bản có ảnh hoặc không ảnh */
fs.rmSync(RA, { recursive: true, force: true });
fs.cpSync(path.join(GOC, "trang"), RA, { recursive: true });
if (anh) {
  fs.cpSync(path.join(GOC, "trang-co-anh"), RA, { recursive: true });
  fs.rmSync(path.join(RA, "_xoa.txt"));
  for (const f of fs.readFileSync(path.join(GOC, "trang-co-anh", "_xoa.txt"), "utf8").split("\n").filter(Boolean)) fs.rmSync(path.join(RA, f), { force: true });
}
const duongQR = qr.duoi === ".png" ? MA_GIU.qr : MA_GIU.qr.replace(/\.png$/, ".jpg");
fs.rmSync(path.join(RA, MA_GIU.qr), { force: true }); fs.writeFileSync(path.join(RA, duongQR), qr.b);
if (anh) fs.writeFileSync(path.join(RA, MA_GIU.anh), anh.b);
fs.writeFileSync(path.join(RA, "assets/kns/anh-chia-se.jpg"), chiaSe.b);
fs.writeFileSync(path.join(RA, "assets/bao-gia/dau-trang.png"), dauBG.b);

/* 6. Thay mã giữ chỗ (dài trước, ngắn sau) */
const thay = [[MA_GIU.tenMien, tenMien], [MA_GIU.host, host], [MA_GIU.diemNhan, v.diemNhan], [MA_GIU.email, v.email],
  [MA_GIU.dienThoai, v.dienThoai], [MA_GIU.tammi, v.tammi], [MA_GIU.benKiemSoat, benKiemSoat], [MA_GIU.diaBan, v.diaBan], [MA_GIU.donVi, v.donVi],
  ...(duongQR !== MA_GIU.qr ? [[MA_GIU.qr, duongQR]] : [])];
let soTep = 0;
const di = d => { for (const t of fs.readdirSync(d)) { const a = path.join(d, t); if (fs.statSync(a).isDirectory()) { di(a); continue; }
  if (!/\.(html|js|json|xml|txt|css|webmanifest)$/.test(t)) continue;
  let s = fs.readFileSync(a, "utf8"), s0 = s; for (const [x, y] of thay) s = s.split(x).join(y);
  if (/kns-ten-mien|kns-thay-the|kns-diem-nhan|KNSDIABAN|KNSDONVI|KNSBENKIEMSOAT|0909000001|0909000002/.test(s)) dung("Còn mã giữ chỗ trong " + path.relative(RA, a));
  if (s !== s0) { fs.writeFileSync(a, s); soTep++; } } };
di(RA);
if (hs.tenMienRieng) fs.writeFileSync(path.join(RA, "CNAME"), host + "\n");
fs.writeFileSync(path.join(RA, ".nojekyll"), "");
console.log(`Đã ghép hồ sơ ${tep} vào ${soTep} tệp. Trang: ${tenMien}/ (${anh ? "có" : "không"} ảnh chân dung, ${v.diemNhan ? "có" : "chưa có"} máy chủ nhận đăng ký).`);
ra("co", "1"); ra("host", host);
