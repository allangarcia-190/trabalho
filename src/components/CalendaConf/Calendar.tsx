
export function calcTable(year: number): number[][][] {
    let array: number[][][] = new Array(12);

    for (let i = 0; i < array.length; i++) {
        array[i] = new Array(6);

        for (let j = 0; j < array[i].length; j++) {
            array[i][j] = new Array(7).fill(0);
        }
    }

    for (let mes = 0; mes < 12; mes++) {
        let primeiroDia = new Date(year, mes, 1).getDay();
        primeiroDia = (primeiroDia + 6) % 7;

        let diasNoMes = new Date(year, mes + 1, 0).getDate();

        for (let dia = 1; dia <= diasNoMes; dia++) { /* descubrir a posicao do dia no calendario semanal*/
            let posicao = primeiroDia + dia - 1;
            let semana = Math.floor(posicao / 7);
            let diaSemana = posicao % 7;

            array[mes][semana][diaSemana] = dia;
        }
    }

    return array;
}
