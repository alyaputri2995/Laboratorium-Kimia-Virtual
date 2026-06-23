let nilai = 0;



function scrollSimulasi(){

document
.getElementById("simulasi")
.scrollIntoView();


}




function mulaiReaksi(){


let larutan1 =
document.getElementById("larutan1").value;


let larutan2 =
document.getElementById("larutan2").value;



let hasil =
document.getElementById("hasilReaksi");


let tabung =
document.getElementById("tabung");



if(

(larutan1=="asam" && larutan2=="basa") ||

(larutan1=="basa" && larutan2=="asam")

){


hasil.innerHTML =
"✅ Reaksi Netralisasi terjadi! HCl + NaOH menghasilkan NaCl + H₂O";


tabung.innerHTML="🧪💨";


}


else if(

larutan1=="air" ||
larutan2=="air"

){


hasil.innerHTML=
"💧 Tidak terjadi reaksi kimia, hanya pengenceran.";


tabung.innerHTML="💧";


}



else{


hasil.innerHTML=
"⚗️ Larutan bercampur tanpa perubahan besar.";


tabung.innerHTML="🧫";


}


}




function jawaban(benar){



if(benar){


nilai +=10;


alert(
"Jawaban benar!"
);


}

else{


alert(
"Jawaban salah!"
);


}



document.getElementById("nilai").innerHTML=
"Nilai: "+nilai;


}