
let cena = 0;
// pole na trojkat a * b

function oblicz(){
    let win = document.getElementById('winylowe').checked; //ok wiec dalem wszyskie let-y za wczesnie i nie dzialalo
let lam = document.getElementById('laminowane').checked; 
let desk = document.getElementById('deska').checked;
    if (win == true){
        cena = 14;
    }
    else if (lam == true) {
        cena = 12;
    }
    else if(desk == true){
        cena = 18;
    }
let dlugosc = document.getElementById('dlugosc').value;
let szczerokosc = document.getElementById('szerokosc').value;

let pole = dlugosc * szczerokosc;
let cena2 = pole * cena;
document.getElementById('wynik').innerHTML = "Koszt: " + cena2 + " zł";
}