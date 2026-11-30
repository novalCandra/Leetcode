let score = prompt("masukam score");
let dataHuda = prompt("Massukan score users pertama");
let dataForga = prompt("Masukan score users kedua");
function SolveProblem(score, dataHuda, dataForga) {
    // validasi pertama
    if (score.length < 3 && Number.parseInt(score) <= 0) return "";

    let N = Number.parseInt(score)

    // perbandingan perulangan
    const perbandinganPertama = dataHuda.replace(/,/g, "").trim().split(/\s+/).map(Number)
    const perbadinganKedua = dataForga.replace(/,/g, "").trim().split(/\s+/).map(Number)


    let dataStateHuda = 0
    let dataStateForga = 0

    // perulanga increments
    for (let i = 0; i < N; i++) {
        if (perbandinganPertama[i] > perbadinganKedua[i]) {
            dataStateHuda++;
        } else if (perbandinganPertama[i] < perbadinganKedua[i]) {
            dataStateForga++;
        }
    }
    console.log(`Score perbadingan dari  Huda dan Forga : huda ${dataStateHuda} - ${dataStateForga} Forga`)
}

SolveProblem(score, dataHuda, dataForga);