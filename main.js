//array global untuk menyimpan data barang
let dataBarang = []

//variabel global untuk menyimpan index barang yang sedang di edit
let indexedit= -1

//fungsi untuk format angka ke rupiah 
function rupiah (angka) {
  return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

//fungsi untuk menyimpan data barang ke dalam array 
function simpan() {
  //ambil nilai dari input
  const nama= document.getElementById('nama').value
  const harga= Number (document.getElementById('harga').value)
  const qty= Number (document.getElementById('qty').value)
  
  //buat object barang
  const barang = {
    nama: nama,
    harga: harga,
    qty: qty
  }
  
  // tambah objek barang ke dalam array
  dataBarang.push(barang)
  
  //tampilkan data barang 
  tampilkan()
  
  //reset atau bersihkan form
  bersihkan()
  
}
//fungsi untuk menampilkan data barang
function tampilkan() {
  let total = 0
    let html = ""

    // loop untuk membuat elemen HTML setiap item barang
    for (let i = 0; i < dataBarang.length; i++) {
        let barang = dataBarang[i]
        let subtotal = barang.harga * barang.qty
        total += subtotal

        html += `
            <div class="item">
                <h3>${i + 1}. ${barang.nama}</h3>
                <div class="info">Harga : Rp ${rupiah(barang.harga)}</div>
                <div class="info">Qty : ${barang.qty}</div>
                <div class="info">Subtotal : Rp ${rupiah(subtotal)}</div>
                <div class="action">
                    <button class="tomboledit" onclick="edit(${i})">Edit</button>
                    <button class="tombolhapus" onclick="hapus(${i})">Hapus</button>
                </div>
            </div>
        `
    }

    html += `
        <div class="total">
            Total: Rp ${rupiah(total)}
        </div>
    `

    document.getElementById("hasil").innerHTML = html
}
 
 function bersihkan(){
document.getElementById('nama').value=''
document.getElementById('harga').value=''
document.getElementById('qty').value=''
 }
 
 //fungsi untuk menghapus item barang
 function hapus (index) {
     //menghapus item dari array berdasarkan index
     dataBarang.splice(index,1)
     
     //setelah berhasil dihapus,tampilkan kembali data barang yang tersisa
     tampilkan()
 }
 
 //fungsi untuk menampilkan data barang yang akan di edit
 //menerima prameter index untuk mengetahui item mana yang akan di edit
 function edit(index) {
     //ambil data barang yang akan di edit berdasarkan index
     const barang= dataBarang [index]
     
     //tampilkan data barang di form untuk di edit
     document.getElementById('nama').value=barang.nama
     document.getElementById('harga').value=barang.harga
     document.getElementById('qty').value=barang.qty
     
     //simpan index barang yang sedang di edit ke variabel global
     indexedit = index
     
    modeedit()
 }
 
 //fungsi untuk menyimpan perubahan data barang yang sudah di edit
 function ubah() {
     //pastikan ada item yang sedang di edit
     if (indexedit == -1) {
         alert("tidak ada item yang sedang di edit.")
         
         //hentikan fungsi jika tidak ada item yang sedang di edit
         return
     }
     //ambil nilai dari input
     const nama= document.getElementById('nama').value
  const harga= Number (document.getElementById('harga').value)
  const qty= Number (document.getElementById('qty').value)
  
  //simpan perubahan data barang ke dalam array berdasarkan index yang sedang di edit
  dataBarang[indexedit].nama = nama
  dataBarang[indexedit].harga = harga
  dataBarang[indexedit].qty = qty
  
  // reset index edit setelah perubahan disimpan
  indexedit = -1
  
  //bersihkan form setelah mengambil nilai
  bersihkan()
  
  //tampilkan kembali data barang yang sudah di ubah
  tampilkan()
  
  modesimpan()
 }
 
 //fungsi untuk menonaktifkan tombol update dan aktifkan tombol simpan saat tidak ada item yang sedang di edit
 function modeedit() {
     document.getElementById('tomboltambah').disabled= true
     document.getElementById('tombolupdate').disabled = false
 }

 
 //fungsi untuk menonaktifkan tombol update dan aktifkan tombol simpan saat tidak ada item yang sedang di edit
 function modesimpan() {
     document.getElementById('tomboltambah').disabled = false
     document.getElementById('tombolupdate').disabled = true
 }