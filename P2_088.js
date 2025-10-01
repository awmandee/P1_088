// fungsi untuk menghitung usia berdasarkan tahun lahir
function hitungUsia(tahunLahir){
    //mendapatkan tahun saat ini menggunakan objek date
    const tahunSekarang = new Date().getFullYear();

    //menghitung usia
    const usia = tahunSekarang - tahunLahir;
    return usia;
}

    //  menangani event submit form
    document.getElementById('formUsia').addEventListener('submit', function (event) {
       event.preventDefault(); // mencegah form dari reload halaman
   
    //mengambil input tahun lahir dari pengguna
    const inputTahunlahir = document.getElementById('tahunLahir').value;

    //koversi input menjadi tipe data number
    const tahunLahir = parseInt(inputTahunlahir, 10);

    //validasi input: pastikan tahun lahir tidak kosong
    if (isNaN(tahunLahir) || tahunLahir <= 0){
        document.getElementById('hasil').innerText = "Masukkan tahun lahir yang valid!";
        return;
    }

    //memanggil fungsi hituUsia
    const usia = hitungUsia(tahunLahir);

    //validasi apakah usia masuk akal
    if(usia < 0){
        document.getElementById('hasil').innerText = "Tahun lahir lebih besar dari tahun sekarang!";
    }else{
        document.getElementById('hasil').innerText = `Usia anda adalah ${usia} tahun.`;
    }
});
