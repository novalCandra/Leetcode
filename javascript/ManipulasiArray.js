function SolveProblem(score) {
    // validasi pertama
    if (score.length < 3) return "";
    // console.log(score)

    let N = Number.parseInt(score[0])


    // perbandingan perulangan
    const perbandinganPertama = score[1]
    const perbadinganKedua = score[2]
    console.log(perbandinganPertama)
    console.log(perbadinganKedua)

    let dataHuda = 0;
    let dataForga = 0;
    console.log(`sebelum masuk perulangan`, dataHuda)
    console.log(`sebelum masuk perulangan`, dataForga)

    // perulanga increments
    for (let i = 0; i < N; i++) {
        if (perbandinganPertama[i] > perbadinganKedua[i]) {
            dataHuda++;
        } else if (perbandinganPertama[i] < perbadinganKedua[i]) {
            dataForga++;
        }
    }
    console.log(`Score perbadingan dari  Huda dan Forga : \nhuda ${dataHuda} - ${dataForga} Forga`)
}