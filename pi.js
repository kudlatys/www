const tablica = [];
for (let a = 0; a < 100; a++){
    tablica[a] = (Math.floor(Math.random()*100));
}

function BubleSort(array){
for(let a = 0; a < array.lenght - 1; a++)
    {for(let b = 0;b < array.lenght - 1 - a; b++)
        {if(array[b] > array[b + 1]){
            let temp = array[b + 1];
            array[b] = array[b + 1];
            array[b ] = temp;
            }

        }

    }

}
function compare (a, b){
    if(a < b){
        return 1;
    }
    if(a > b){
        return -1;
    }
    return 0;
}

function compare2(a, b){
    return a < b ? -1 : a > b ? 1 : 0;
}

function compare3(a, b){
    return a - b;
}
function compare (a, b){
    if(a%2 == 0 & b%2 == 0){
        if(a > b){
            return 1;
        }
        if(a < b){
            return -1;
        }
            return 0;
    }
    if(a%2 == 0 && b%2 != 0)

}