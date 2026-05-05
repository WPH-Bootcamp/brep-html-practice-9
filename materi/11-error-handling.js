try {
  console.log(x);
} catch (error) {
  console.error("An error occurred:", error.message);
} finally {
  console.log("Finally selalu jalan");
}

function checkUmur(umur) {
  if (umur < 18) {
    throw new Error("Umur harus 18 tahun ke atas bosssss ");
  }
  return "Umur valid";
}

try {
  console.log(checkUmur(17));
} catch (error) {
  console.error("An error occurred:", error.message);
} finally {
  console.log("Pengecekan umur selesai");
}
