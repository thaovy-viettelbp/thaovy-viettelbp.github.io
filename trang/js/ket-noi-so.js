window.CDS = window.CDS || {};
(function () {
    "use strict";
    var KNS = CDS.kns = {};
    KNS.thuongHieu = {
        ten: "KẾT NỐI SỐ",
        tenMien: "kns-ten-mien.invalid",
        khauHieu: "Kết nối công nghệ – Kiến tạo tương lai",
        thongDiep: "CHUYỂN ĐỔI SỐ CÙNG VIETTEL",
        logo: "1",
        logoDaDuyet: false,
        tuyenBoAnDanh: "",
        tuyenBo: ""
    };
    KNS.truyCapNhanh = [
        { ten: "Di động, 5G", bt: "tin-hieu", r: "gp-ca-nhan-gia-dinh" },
        { ten: "Internet, WiFi", bt: "wifi", tim: "internet" },
        { ten: "Camera", bt: "camera", tim: "camera" },
        { ten: "TV360", bt: "phat", r: "gp-ca-nhan-gia-dinh" },
        { ten: "Tendoo", bt: "cua-hang", sp: "tendoo" },
        { ten: "Hóa đơn điện tử", bt: "hoa-don", sp: "sinvoice" },
        { ten: "Chữ ký số", bt: "but", sp: "viettel-ca" },
        { ten: "Tammi", bt: "chat", r: "tammi" },
        { ten: "Cloud, AI", bt: "may", r: "cong-nghe" }
    ];
    var MAU = { do: "#EE0033", den: "#000000", than: "#44494D", xam: "#B5B4B4", nhat: "#F2F2F2", trang: "#FFFFFF" };
    var TM = function () { return String((KNS.thuongHieu && KNS.thuongHieu.tenMien) || "").toUpperCase(); };
    var vua = function (phu, rong) { return phu.length > 18 ? ' textLength="' + Math.min(rong, Math.round(phu.length * 8)) + '" lengthAdjust="spacingAndGlyphs"' : ""; };
    function chu(x, y, c1, c2, phu, mPhu) {
        return '<text x="' + x + '" y="' + y + '" font-family="Roboto,Arial,Helvetica,sans-serif" font-weight="900" font-size="25" letter-spacing=".3" fill="' + c1 + '">KẾT NỐI <tspan fill="' + c2 + '">SỐ</tspan></text>' +
            '<text x="' + (x + 1) + '" y="' + (y + 17) + '"' + vua(phu, 226 - x) + ' font-family="Roboto,Arial,Helvetica,sans-serif" font-weight="500" font-size="11" letter-spacing="1.1" fill="' + mPhu + '">' + phu + "</text>";
    }
    KNS.logo = function (pa, kieu, nhan) {
        var t = kieu === "trang", c1 = t ? MAU.trang : MAU.den, c2 = MAU.do, cThan = t ? MAU.trang : MAU.than, cPhu = t ? MAU.xam : MAU.than;
        var aria = ' role="img" aria-label="' + (nhan || "KẾT NỐI SỐ") + '"', g;
        if (pa === "2") {
            g = '<circle cx="28" cy="28" r="19" fill="none" stroke="' + (t ? MAU.than : MAU.xam) + '" stroke-width="2.5"/>';
            for (var i = 0; i < 6; i++) {
                var a = (-90 + i * 60) * Math.PI / 180;
                g += '<circle cx="' + (28 + 19 * Math.cos(a)).toFixed(2) + '" cy="' + (28 + 19 * Math.sin(a)).toFixed(2) + '" r="4.6" fill="' + (i === 0 ? MAU.do : cThan) + '"/>';
            }
            g += '<circle cx="28" cy="28" r="8.5" fill="' + MAU.do + '"/>';
            return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 236 58"' + aria + ">" + g + chu(62, 29, c1, c2, TM(), cPhu) + "</svg>";
        }
        if (pa === "3") {
            return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 58"' + aria + ">" +
                '<text x="2" y="31" font-family="Roboto,Arial,Helvetica,sans-serif" font-weight="900" font-size="27" letter-spacing=".2" fill="' + c1 + '">KẾT NỐI</text>' +
                '<rect x="118" y="6" width="58" height="33" rx="10" fill="' + MAU.do + '"/>' +
                '<text x="147" y="32" text-anchor="middle" font-family="Roboto,Arial,Helvetica,sans-serif" font-weight="900" font-size="25" fill="#FFFFFF">SỐ</text>' +
                '<text x="3" y="52" font-family="Roboto,Arial,Helvetica,sans-serif" font-weight="500" font-size="11" letter-spacing="1.1" fill="' + cPhu + '"' + vua(TM(), 184) + '>' + TM() + '</text></svg>';
        }
        g = '<path d="M14 9v38" stroke="' + cThan + '" stroke-width="7" stroke-linecap="round"/>' +
            '<path d="M15 28L39 11M15 28l24 17" stroke="' + MAU.do + '" stroke-width="6" stroke-linecap="round"/>' +
            '<circle cx="40" cy="11" r="6" fill="' + MAU.do + '"/><circle cx="40" cy="45" r="6" fill="' + MAU.do + '"/>' +
            '<circle cx="15" cy="28" r="6.5" fill="' + (t ? "#111214" : MAU.trang) + '" stroke="' + MAU.do + '" stroke-width="3.5"/>';
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 58"' + aria + ">" + g + chu(58, 29, c1, c2, TM(), cPhu) + "</svg>";
    };
    KNS.phuongAnLogo = [
        { id: "1", ten: "Phương án 1 – Kết nối", y: "Chữ K dựng từ các nút mạng nối với nhau: kết nối con người, tổ chức với công nghệ. Dễ nhận ra ở cỡ nhỏ (biểu tượng trình duyệt, ảnh đại diện).", deXuat: true },
        { id: "2", ten: "Phương án 2 – Hệ sinh thái", y: "Một lõi đỏ và 6 điểm trên vòng tròn, tổng cộng 7 điểm ứng với 7 nhóm giải pháp. Hợp với thông điệp hệ sinh thái chuyển đổi số." },
        { id: "3", ten: "Phương án 3 – Tối giản", y: "Chỉ dùng chữ, chữ SỐ đặt trong khối đỏ. Gọn, dễ in trên danh thiếp, áo, biển hiệu; kém nổi hơn ở cỡ biểu tượng rất nhỏ." }
    ];
    var GOP = { "giao-duc": ["chinh-quyen", "phuong-xa"], "y-te": ["chinh-quyen", "phuong-xa"] };
    var THEM = { "ca-nhan-gia-dinh": ["internet-xgspon-wifi7", "viettel-home-camera", "mang-5g-viettel"] };
    (CDS.sanPham || []).forEach(function (p) {
        var ds = [], lv = [];
        (p.nhom || []).forEach(function (g) { if (GOP[g])
            lv.push(g); (GOP[g] || [g]).forEach(function (m) { if (ds.indexOf(m) < 0)
            ds.push(m); }); });
        Object.keys(THEM).forEach(function (n) { if (THEM[n].indexOf(p.id) >= 0 && ds.indexOf(n) < 0)
            ds.push(n); });
        p.nhom = ds;
        p.linhVuc = lv;
    });
    KNS.caNhan = [
        { id: "internet", ten: "Internet cáp quang gia đình", bt: "wifi", mo: "Chọn gói theo số người, số thiết bị dùng cùng lúc và nhu cầu học, làm việc tại nhà.", sp: ["internet-xgspon-wifi7"] },
        { id: "combo-tv", ten: "Combo Internet và truyền hình", bt: "phat", mo: "Internet kèm truyền hình cho cả nhà trên một hợp đồng.", sp: [] },
        { id: "di-dong", ten: "Gói cước di động 4G, 5G", bt: "tin-hieu", mo: "Gói data, thoại theo nhu cầu; hỗ trợ chọn gói phù hợp mức dùng hằng tháng.", sp: ["mang-5g-viettel"] },
        { id: "camera", ten: "Camera gia đình", bt: "camera", mo: "Quan sát nhà, cửa hàng nhỏ từ điện thoại; tư vấn vị trí lắp đặt.", sp: ["viettel-home-camera"] },
        { id: "wifi", ten: "WiFi và thiết bị mạng trong nhà", bt: "mang", mo: "Phủ sóng WiFi cho nhà nhiều tầng, nhiều phòng.", sp: [] },
        { id: "thanh-toan", ten: "Thanh toán, ví điện tử", bt: "vi", mo: "Thanh toán hóa đơn, cước dịch vụ không dùng tiền mặt.", sp: [] }
    ];
    KNS.caNhanNguon = { ten: "viettel.vn", url: "https://viettel.vn" };
    KNS.trangThaiCN = {
        "thuong-mai": { ten: "Đang cung cấp thương mại", lop: "ok" },
        "thuong-mai-mot-phan": { ten: "Đang cung cấp, đang đối chiếu thêm", lop: "ok" },
        "thu-nghiem": { ten: "Đang thử nghiệm", lop: "cho" },
        "nghien-cuu": { ten: "Đang nghiên cứu", lop: "cho" },
        "dang-xac-minh": { ten: "Đang xác minh", lop: "xam" }
    };
    KNS.congNghe = [
        { id: "5g", ten: "Mạng di động 5G", bt: "tin-hieu", mo: "Tốc độ cao, độ trễ thấp cho thiết bị di động và ứng dụng thời gian thực.", sp: ["mang-5g-viettel"] },
        { id: "5g-pmn", ten: "Mạng 5G dùng riêng cho nhà máy", bt: "nha-may", mo: "Mạng 5G riêng trong phạm vi nhà máy, khu công nghiệp.", sp: ["5g-pmn"] },
        { id: "cloud", ten: "Cloud – điện toán đám mây", bt: "may", mo: "Máy chủ, lưu trữ, sao lưu trên hạ tầng trong nước.", sp: ["viettel-cloud"] },
        { id: "data-center", ten: "Trung tâm dữ liệu", bt: "toa-nha", mo: "Đặt máy chủ, thuê chỗ tại trung tâm dữ liệu.", sp: ["viettel-idc-colocation"] },
        { id: "iot", ten: "IoT, kết nối vạn vật", bt: "cham", mo: "Nền tảng kết nối, quản lý thiết bị cảm biến, M2M.", sp: ["viettel-iot-platform"] },
        { id: "ai", ten: "AI – trợ lý ảo, phân tích hình ảnh", bt: "ai", mo: "Trợ lý ảo hỗ trợ cán bộ, phân tích hình ảnh camera.", sp: ["tro-ly-ao-can-bo-cong-chuc", "viettel-vms-iva", "viettel-cyberbot"] },
        { id: "an-toan", ten: "An toàn thông tin", bt: "khien", mo: "Giám sát an ninh mạng, bảo vệ máy trạm, máy chủ.", sp: ["vcs-ajiant", "soc247", "viettel-threat-intelligence"] },
        { id: "xgs-pon", ten: "XGS-PON và WiFi 7", bt: "wifi", mo: "Cáp quang thế hệ mới kèm thiết bị WiFi 7.", sp: ["internet-xgspon-wifi7"] },
        { id: "fttr", ten: "FTTR – cáp quang đến từng phòng", bt: "mang", mo: "Cáp quang kéo đến từng phòng thay cho cáp đồng.", sp: [] },
        { id: "starlink", ten: "Internet vệ tinh", bt: "tin-hieu", mo: "Kết nối vùng xa, vùng khó kéo cáp.", sp: [], ghiChu: "Chưa có nguồn chính thức của Viettel về dịch vụ này trong danh mục. Chỉ tư vấn khi có xác nhận." }
    ];
    KNS.trangThaiCuaCN = function (cn, spTat) {
        if (cn.trangThai)
            return cn.trangThai;
        var ds = (cn.sp || []).map(function (id) { return spTat.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
        if (ds.some(function (p) { return p.doTinCay === "da-doc-nguon"; }))
            return "thuong-mai";
        if (ds.some(function (p) { return p.doTinCay === "doc-mot-phan"; }))
            return "thuong-mai-mot-phan";
        return "dang-xac-minh";
    };
    KNS.goiNganh = [
        { ten: "Cửa hàng bán lẻ, tạp hóa", sp: ["tendoo", "sinvoice", "viettel-money-diem-chap-nhan-thanh-toan"] },
        { ten: "Quán ăn, cà phê", sp: ["tendoo", "sinvoice", "viettel-money-diem-chap-nhan-thanh-toan", "ftth-doanh-nghiep"] },
        { ten: "Tiểu thương chợ truyền thống", sp: ["viettel-money-cho-4-0", "tendoo"] },
        { ten: "Nông sản, đặc sản địa phương", sp: ["vmark", "tendoo", "sinvoice"] },
        { ten: "Dịch vụ: spa, salon, sửa chữa", sp: ["tendoo", "sinvoice", "sms-brandname"] }
    ];
})();
