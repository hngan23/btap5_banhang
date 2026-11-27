function doiTrangThai(checkbox) {
    const row = checkbox.closest("tr");
    const inputSl = row.querySelector(".sl-mua");
    inputSl.disabled = !checkbox.checked;
    if (!checkbox.checked) {
        inputSl.value = 0;
    } else if (parseInt(inputSl.value, 10) <= 0) {
        inputSl.value = 1;
    }
}

function tinhTongTien() {
    const rows = document.querySelectorAll("#bangHang tbody tr");
    let tong = 0;

    for (const row of rows) {
        const chon = row.querySelector(".chon").checked;
        const inputSl = row.querySelector(".sl-mua");
        const ton = parseInt(row.querySelector(".ton").innerText, 10);
        const gia = parseFloat(row.querySelector(".gia").getAttribute("data-gia"));

        if (chon) {
            const sl = parseInt(inputSl.value, 10);
            if (isNaN(sl) || sl < 1 || sl > ton) {
                alert(`Số lượng mua của ${row.children[1].innerText} phải từ 1 đến ${ton}.`);
                inputSl.focus();
                return;
            }
            tong += sl * gia;
        }
    }

    if (document.getElementById("vat").checked) {
        tong = tong * 1.1;
    }

    document.getElementById("tongCong").value = Number(tong.toFixed(2));
}

function nhapLai() {
    const rows = document.querySelectorAll("#bangHang tbody tr");
    for (const row of rows) {
        const chon = row.querySelector(".chon");
        const inputSl = row.querySelector(".sl-mua");
        chon.checked = false;
        inputSl.value = 0;
        inputSl.disabled = true;
    }
    document.getElementById("vat").checked = false;
    document.getElementById("tongCong").value = "0";
}

const checkboxes = document.querySelectorAll("#bangHang .chon");
for (const cb of checkboxes) {
    cb.addEventListener("change", function () {
        doiTrangThai(this);
    });
}

document.getElementById("btnOk").addEventListener("click", tinhTongTien);
document.getElementById("btnNhapLai").addEventListener("click", nhapLai);
document.getElementById("btnIn").addEventListener("click", function () {
    window.print();
});