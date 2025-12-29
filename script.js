let cart = JSON.parse(localStorage.getItem("cart")) || [];
let mode = "login";

function addToCart(nama, harga, gambar) {
  let index = cart.findIndex(item => item.nama === nama);
  if (index !== -1) {
    cart[index].qty += 1;
  } else {
    cart.push({ nama, harga, gambar, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(nama + " ditambahkan ke keranjang");
}


function updateCartCount() {
  let totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("cart-count").innerText = totalQty;
}


// Fungsi login, modal, searchProduk, checkout dll tetap sama
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
});

function searchProduk() {
  let input = document.getElementById("search").value.toLowerCase();
    let count = 0;

    document.querySelectorAll(".card").forEach(card => {
        let h3 = card.querySelector("h3");
        let nama = h3.innerText.toLowerCase();

        // reset highlight
        h3.innerHTML = h3.innerText;

        if (nama.includes(input) && input !== "") {
            // highlight kata yang dicari
            let regex = new RegExp(`(${input})`, "gi");
            h3.innerHTML = h3.innerText.replace(regex, `<span class="highlight">$1</span>`);

            card.style.display = "block";
            count++;
        } else if (input === "") {
            // jika input kosong, tampilkan semua
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("search-count").innerText = input === "" ? "" : `${count} hasil ditemukan`;
}

function openAkun() {
  document.getElementById("modalAkun").style.display = "flex";
}

function closeAkun() {
  document.getElementById("modalAkun").style.display = "none";
}

function switchMode() {
  if (mode === "login") {
    mode = "register";
    document.getElementById("judulAkun").innerText = "Daftar Akun";
    document.getElementById("switchText").innerHTML =
      'Sudah punya akun? <span onclick="switchMode()">Login</span>';
  } else {
    mode = "login";
    document.getElementById("judulAkun").innerText = "Login";
    document.getElementById("switchText").innerHTML =
      'Belum punya akun? <span onclick="switchMode()">Daftar</span>';
  }
}

function login() {
  let user = username.value;
  let pass = password.value;

  if (!user || !pass) return alert("Lengkapi data");

  if (mode === "register") {
    localStorage.setItem("akun", JSON.stringify({ user, pass }));
    alert("Akun berhasil dibuat");
    switchMode();
    return;
  }

  let akun = JSON.parse(localStorage.getItem("akun"));
  if (!akun || akun.user !== user || akun.pass !== pass)
    return alert("Login gagal");

  localStorage.setItem("login", user);
   updateAkunButton();
  closeAkun();
}
// Logout
function logout() {
    localStorage.removeItem("login");
    updateAkunButton();
    alert("Logout berhasil");
}
function updateAkunButton() {
    const akunBtn = document.querySelector(".akun");
    let loginUser = localStorage.getItem("login");
    if (loginUser) {
        akunBtn.innerText = "Hi, " + loginUser;
    } else {
        akunBtn.innerText = "Sign Akun";
    }
}
document.addEventListener("DOMContentLoaded", () => {
    const akunBtn = document.querySelector(".akun");
    akunBtn.onclick = () => {
        let loginUser = localStorage.getItem("login");
        if (loginUser) {
            if (confirm("Apakah Anda ingin logout?")) {
                logout();
            }
        } else {
            openAkun();
        }
    };

    updateAkunButton();
    updateCartCount();
});
window.onload = () => {
    let loginUser = localStorage.getItem("login");
    if (loginUser) {
        document.querySelector(".akun").innerText = "Hi, " + loginUser;
    }
    updateCartCount();
};
// Checkout protection
function checkout() {
    let loginUser = localStorage.getItem("login");
    if (!loginUser) {
        alert("Silakan login terlebih dahulu");
        openAkun();
    } else {
        window.location.href = "checkout.html";
    }
}

document.addEventListener("DOMContentLoaded", () => {
  const adminBtn = document.querySelector(".admin-btn");

  if (localStorage.getItem("adminLogin") === "true") {
    adminBtn.innerText = "Dashboard Admin";
    adminBtn.href = "admin.html";
  }
});
