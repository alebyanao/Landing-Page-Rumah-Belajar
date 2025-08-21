// Menampilkan alert saat tombol "Cek Disini" diklik
document.querySelector(".btn").addEventListener("click", function () {
    alert("Terima kasih telah mengecek Rumah Belajar!");
  });
  
  // Smooth scroll untuk setiap link di navigasi
  const links = document.querySelectorAll("nav ul li a");
  
  for (const link of links) {
    link.addEventListener("click", clickHandler);
  }
  
  function clickHandler(e) {
    e.preventDefault();
    const href = this.getAttribute("href");
    document.querySelector(href).scrollIntoView({
      behavior: "smooth",
    });
  }
  
  function toggleDescription(element) {
    element.classList.toggle("active");
}


