let nama : string = "John Doa"
let umur : number = 30;
let isStudent : boolean = true;

console.log(`Nama: ${nama}`);
console.log(`Umur: ${umur}`);
console.log(`Apakah Mahasiswa: ${isStudent}`);

let hobi: string[] = ["Koding", "Sepak Bola", "Memasak"]
console.log (`nama:{nama} memiliki hobi: ${hobi[0]}`)

if (umur <= 17){
    console.log(`$(nama) underage`);
} else {
    console.log(`${nama} is an adult`);
}

let hari: string = "Senin";

switch(hari) {
    case "Senin ":
        console.log("weekend");
        break;
    case "Jumat":
        console.log("benfore weekend");
        break;
    default:
        console.log("weekend");
}

for (let i = 0; i < hobi.length; i++ ){
    console.log(`hobi ke-${i + 1} : ${hobi[i]}`);
}

function tambah(a: number, b: number) : number {
    return a + b;
}

let hasil = tambah (4, 5);
console.log(`hasil penjumlahan : ${hasil}`);
