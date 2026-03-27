/* declaration  par let:/*
let nom ="hayat";
let ville = "tanger";
let age = 20 ;
age = 25 ;
console.log(ville);
    /* declaration par const*/

   /* const pays= "Maroc ";
    const tva = 0.2;
    const message= " bienvenue";
    console.log(message);
     et mise à jour de variable 
    let prix = 100;
    prix = 80;
    console.log(prix);
    let quantite = 3;
    quantite = 5;
    console.log(quantite);
    let nom = "imaghri";
    let prénom = "hayat";
    console.log(nom, ""+prénom);
    /* variables de type text
    let solgan = " just do it";
    let marque = "nike";
    let pub = ( marque+ " - "+ solgan);
    console.log(pub);
    solgan = " impossible is nothing";
    pub = ( marque+ " - "+ solgan);
     console.log(pub);
     /* variables de type nombre 
     let salaire = 5000;
     salaire = salaire + (salaire * 10/100);
     let annee = 2025 ;
     console.log(salaire);
     console.log(annee);
     /* variebles booléenes 
     let estconnecte = true;
     let estadmin = false ;
     let feuvert = true;
     let modedepassevalide = true;
     let estAdmin = false;
     let estpublie = true;
     /* prédire le résultat 
     console.log(5=="5") ;
     console.log(5==="5") ;
     console.log(10 !="8");
     console.log(10 !=="10");
     console.log(4 <"7");
     console.log(4 >"7");
     console.log( 7>=7);
     console.log( 5<=3);
     console.log( "abc" == "abc");
     console.log(null == undefined);
     /* exercices avec les variables 
     let a =6;
     let b = "6";
     console.log( a == b);
     let A = 6;
     let B = "6";
     console.log(A ===B);
     let note = 15;
     console.log( note >= 10);
     let age = 17;
     console.log=( age >=18);
     let isActive = true;
     console.log(isActive == 1);

     /* exercices à compléter  

     let a1 = 20;
     let b1 = 15;
     console.log(a1> b1);
     let mot1 = "chat";
     let mot2 = "chien";
     console.log(mot1 == mot2);

     let x = 5;
     if ( x>= 1 && x<= 10) {
        console.log( "x est entre 1 et 10");
     } else {
        console.log("x n'est pas entre 1 et 10");
     }
     let prix1 = 100;
     let solde1 = 50 ;
     if ( solde1 < prix1){
        console.log("solde1 est insuffissant pour payer le prix1" );
     } else {
        console.log("paiement possible");
     }

     
      let a2 = 15;
     let b2= 30;
     if ( a2>b2) {
        console.log("a2 est plus grand que b2");
     } else {
        console.log("b2 est plus grand que a2");
     }

     let température =13;
     if( température<10){
        console.log( "froid");
     } else if( température >=10 && température<= 25){
        console.log( "douce");
     }else { console.log( "chaud");}


     let longueur= 5;
     let contientchiffre= true ;
     if ( longueur>= 8 && contientchiffre) {
        console.log( " le mode de passe est sécurisé");
     } else {
        console.log( "mode de passe est faible");
     }
     let notemath = 17;
     let notefr= 16;
     let noteinfo= 14;
      if( notemath> notefr && notemath> noteinfo){
         console.log(" la meilleur note est math");
      } else if  ( notefr> notemath && notefr> noteinfo){
         console.log(" la meilleur note est français");
       } else {
         console.log(" la meilleur note est informatique");
       }
let age1 = 17;
let aCarteMembre = true;
if ( age >= 18)   { 
   if( aCatreMembre){
         console.log(" accée autorisé");
   }else {
   console.log(" catre membre requise");}
} else { console.log(" accée refusé");}



let emailcorrect = true;
let modedepassecorrect = false;
if ( emailcorrect = true ){
   if ( modedepassecorrect = true){
      console.log(" connexion réussie");
   }else {
       console.log(" mode de passe incorrect");}
} else{ console.log(" email incorrect");}

let note3= 14;
if ( note3 >= 10){
   if ( note3 >= 16){
      console.log(" très bien");
   } else {
      console.log(" admis");}
} else {
   console.log(" échec");}
  
let montant = 200;
let estpremium = true;
if (montant >= 100){
   if (estpremium){
      console.log("livraison gratuit express ");
   }else{
      console.log("livraison gratuit standart ");
   }
}else{
   console.log(" frais de livraison gratuit appliqué");
}

let modedepasselongueur =6;
let contientchiffre1 = true;
let contientmajuscule = true;
if (modedepasselongueur >= 8 ){
   if (contientchiffre1 ){
      if (contientmajuscule ){
         console.log(" mode de passe très sécurisé");
      }else{
    
      console.log(" ajouter une majuscule");
   }
   } else {
      console.log(" ajouter un chiffre");
}
}
 else {
      console.log(" mot de passe trop court");}
   
let panier = ["pomme", "banane", "kiwi"];
console.log( panier[0]);
console.log(panier[2]);
panier[1] = "orange";
panier.push( " fraise");
panier.unshift(" mangue");
panier.pop()
 
console.log(panier.length);
panier.includes(" kiwi");
let panier2 = panier.slice( 0,2);
console.log( panier2);
console.log( panier.indexOf("pomme"));
let nouveauPanier = panier.slice( 0, 2);
console.log(n(ouveauPanier);*/





/*let i= 1 ;
while( i<= 20 ) {
   console.log(i);
   i++
} 
 let i1 = 0;
 while ( i1 < 10) {
   console.log(" je progresse");
   i1++
 } 
let i2 = 100;
while ( i2>= 90) {
   console.log(i2);
   i2--
} 

   let i3 = 0 ;
   while ( i3<= 30){
      console.log(i3);
      i3 +=3
   } 
  let password = "";
  while ( password !=="admin123" ){
   password = prompt(" entre le mode de passe");
  }
 let i = 1;
 while( i<= 50) {
   if( i % 5 === 0){
      console.log(i);
}
i++
 } 
let i = 1;
while ( i <= 20){
if( i % 2 == 0){
      console.log(" pair");
   } else {
      console.log(" impair");
}
i++
} 
 
let i = 1;
while ( i<= 50){
   
} n

let notes = [ 9, 12, 5, 17, 10];
for ( let i = 0 ; i < notes.length ; i++){
   if ( notes[i]> 10) {
      console.log(notes[i]);
   }

} 

   let ages = [ 16, 21, 15, 18, 20];
   for ( let i= 0 ; i< ages.length ; i++){
      if ( ages[i]>= 18){
         console.log( ages[i] + "est majeur");
      } else {
         console.log( ages[i] + " est mineur");
      }
   } 
  let produits = [ " pomme", " banane", " poire", " abricot"];
  for ( let i = 0 ; i < produits.length ; i++){
   if ( produits[i].includes ("p")){
      console.log( produits[i]);
   }
  } 
 let noms = [ " sami", " sara", " ali", "samira"];
 for ( let i = 0 ; i < noms.length ; i++){
   if ( noms[i].includes ("sa")){
      console.log( noms[i]);
   }
  } 
 let nombre = 7;
 
 let mu = 0;
 for ( let i = 0; i< )

 
 function message (){
   console.log("bienvenue");

 }
 message()

function appel(){
   let nom = prompt( " entrer votre nom");
   console.log( " hello" , nom);
}
appel()

function nombre(){
   let x = prompt(" entrer un nombre");
   if( x % 2== 0){
      return console.log("pair") 
   } else {
      return console.log ("impair")
   }
}
nombre()

function carré(z){
return z*z
}
carré(7)
console.log(carré(7));

function somme(tab){
   let somme = 0
   for(i=0;i<tab.length;i++){
      somme+=tab[i]
   }
   return somme
}

let tab2= [3,8,7,8]
console.log(somme(tab2))

let tab5 = [ 5, 9,7,6];
console.log( somme(tab5))

 function demandernombre(){
let tab=[];
   for( let i=0;i<5;i++){
     let nombre = prompt( " entrer un nombre")
     tab.push( nombre);
   }
    return tab
 }
   let enterNombres  = demandernombre()
 console.log(enterNombres);
 
function min(tab){
   let min = tab[0];
for(i=0;i<tab.length;i++){
   if(tab[i]<min){
      min=tab[i]
   }
}

   return min
}
let nombres = [ 8, 13,17,19];
let resultat = min(nombres);
// console.log(resultat);
let nombre =prompt("dakhl nombre")
function multiplication(nombre){

   for ( let i=0; i<=10; i++){
      let resultat = nombre * i;
      console.log(nombre + " x" + i + " =" + resultat);
   }
   return nombre
}

multiplication(nombre)

 function calculeMoyenne(nb){
let nb = prompt( " combien de notes à saisir");
 let notes = [];
 let somme = 0;
 
for ( let i = 0; i< nb.length; i++){
   let note = nombre (prompt ( " entrez un note"));
  notes.push(note);
  somme = somme+ notes[i];
 
 }
return somme / nb
 }
 calculeMoyenne(nb)
 let moyenne =somme
 console.log(moyenne) 

 
// let x= 7;
// for( let i= 1; i<= 10; i++){
//    console.log(x," *",i,"=",x*i)
// }
 const greet = () => {
   console.log( " bienvenue")
 }
greet()

const multiplication = (a,b) =>{
return a * b
}
console.log( multiplication(3 , 9));

const carré = ( x , a) =>{
   return x *a
}
console.log( carré( 6 ,6))

const addition = (a,b) =>{
return a + b
}
console.log( addition(5,9))

const apple = ()=>{
   let tab=[ "hayat", "raje", "sara"];
   for( let i= 0; i< tab.length;i++){
      console.log( tab[i]);
   }
}
apple()

const carré = (t)=>{
   
   for ( let i=0; i<t.length; i++)
       
   console.log(t[i]*t[i] )

}
let t=[4, 8,9]
carré(t)


const caractère=(c) => {
   for( let i=0; i<c.length;i++)
      console.log(c[i])
}
let car="hayat"
caractère(car)

const longueur=(t)=>{
   for( let i=0; i< t.length;i++){
      console.log( t[i].length)
   }
}
let t2= [ "hayat","sara","raja"]
longueur(t2)

const somme =(tab)=>{
   let somme= 0;
for( let i=0; i< tab.length;i++)
somme= somme + tab[i];
console.log( somme)
}
let t3=[ 9,7,6,5];

somme(t3)

const notes=(t1)=>{
for ( let i=0; i<t1.length;i++)
   
if(t1[i]>10 ){
   console.log(t1[i])
}
}
let t3=[ 7,12,18,19]
notes(t3)

const age=(t) =>{
   for( let i=0; i<t.length;i++)
      if(t[i]>= 18){
         console.log("majeur");
      }else {
         console.log(" mineur")
      }
}
let tab=[ 12,19,20,18];
age(tab)

const produits=(t) =>{
for( let i= 0; i<t.length;i++){
   if ( t[i].includes("p")){
      console.log( t[i]);
   }
   
}
}
let tab2= [" pomme", " banane", " poire", " abricot"]
produits(tab2)

const voiture= {
   marque: " nissan",
   modele: " gtr r34",
   annee: 1999,
demarrer: function(){
   return this.marque + "" + this.annee;
}
};
console.log( voiture.marque,voiture.modele,voiture.annee);
voiture.couleur= " noir",.
console.log( voiture.couleur);
//console.log( voiture.);
marque= voiture.demarrer;

const personne ={
   nom:" hayat",
   age: 22,
};
console.log(personne.nom);
personne.age=23;
console.log(personne.age);
personne.profession= " etudiante";
console.log( personne.profession);
personne.presentation= function(){
   console.log(" bonjour, je m' appelle" + this.nom +" et j'ai"+ this.age +" ans.");
}
personne.presentation()

const etudiant = {
   nom: " raja",
   notes:[ 12,16,18],

}
etudiant.moyenne= function(){
   let somme=0;
   for ( let i=0; i< etudiant.notes.length;i++){
      somme += ( etudiant.notes)[i]
   }
   return somme /etudiant.notes.length
}
etudiant.moyenne();
console.log( etudiant.moyenne())

let x= 7;
 for( let i= 1; i<= 10; i++){
    console.log(x," *",i,"=",x*i)
}
    

let mot= prompt( " entrer un mot");
for( let i=0; i<mot.length;i++){
   console.log(mot[i])
}
   
  let som= 0;
  for( let i=1; i<=10;i++){
   som+=som[i]
   console.log(som[i])
  }
   
  let produits=1;
  for( let i= 1; i<=10;i++){
produits= produits*i
  }
  console.log(produits)
  

let num= prompt(" entrer un nombre")
let fact=1;
for( let i=1; i<=num;i++){
   fact= fact*i
}
console.log(fact)


let max=0

for( let i=1; i<=5;i++){
let num=Number( prompt( " entrez un 5 nombres"))
   if(  num> max){
   max=num

   }
}
 console.log(max)
 

 let a=Number(prompt("entrez un nombre"))
 let b=Number(prompt("entrez un nombre"))
 let c=Number(prompt("entrez un nombre"))
let min=a
if( b<min){
   min=b
}
if( c<min){
   min=c
}
console.log(min)
)
}

let fruits=[ "pomme","banane","orange","kiwi"];
for( let fruit of fruits){
   console.log(fruit)
}
   
  let nombres=[5,10,8,3,7] ;
  let som=0
    for( let nombre of nombres) {
      som= som+nombre
      
    } 
    console.log(som) 
    
   let mots=[ "javascript","html","css","react","node" ]  
   for( let mot of mots) {
      if( mot.length>4){
         console.log(mot)
      }
   }
      
     let couleurs=[ "rouge","vert","bleu","jaune"]
     for( let couleur in couleurs) {
      console.log(couleur)
     }
      
     let villes=[ "paris","rabat","madrid","rome"]
     let i=0;
     for( let ville in villes){
      console.log(ville,villes[i]);
      i++
     }
      
     let etudiant={
      nom:"salma",
      age:22,
      ville: "marrakech",
     }
     for( let cg in etudiant){
      console.log(cg + " :" + etudiant[cg])
     }
      
     function algo2(a, b) {

   let c;

   c = a + b;
   a = 2;
   c = b - a;

   return c;
}

console.log(algo2(3,5))

let a=8;
let b;
b=a+1;

let a="i";
let b="an";
let c="g";
let d="ory";
let e="the";
d=e;



let a=5;
let b= 9;
a= 9;
b=5;

let a= 4;
 while(a !=1){
if( a%2==0){
   console.log(a/2)
} else {
   console.log(a=a*3+1)
}
 }

let fruits=[]
fruits.push("pomme");
fruits.push("banane")
fruits.push("orange")
console.log( fruits)
// console.log(fruits[0]
console.log( fruits[2])

let panier=[ "lait","pain","sucre"];
panier.push("café")
console.log(panier[1])
panier[2]= " thé";
console.log(panier)


  let n1=Number( prompt(" entrez un  nombre"))
 let n2=Number(prompt(" entrez un nombre"))
//  let N1;
//  let N2;
//  if(n1>n2){
//    N1=n1;
//    N2=n2
//  } else{
//    N1=n2;
//    N2=n1
//  }
//  console.log(N1)
//  console.log(N2)

// let a=Number(prompt(" entrez a"))
// let b=Number(prompt("entrez b"))
// let x=-b/a
// console.log(x)

// let lettre=prompt(" entrez un lettre")
// if( lettre=== "a"){
//    console.log(" groupe A")
// } else if(lettre==="b"){
//    console.log(" groupe B")
// } else if ( lettre==="c"){
//    console.log("groupe c")
// } else{
//    console.log(" ce groupe n'existe pas")
// }
   
//   let nombres = [2,3,4,5];
//   let carres = [];
//   for( let i=0; i< nombres.length;i++){
//    carres.push( nombres[i]*nombres[i]);
//   }
//   console.log(carres)
// */
// let nombres =[5, 10, 15];
// let somme =0;
// for( let i =0;i< nombres.length;i++){
//    somme = somme+ nombres[i]
// }
// console.log(somme)
// let a="i"
// let b="an";
// let c="g";
// let d="ory";
// let e="the";
// d=e+d
// a="b"+a;
// b="b"+b;
// a=a+c;
// b= b+c;
// a=e+a+b+d;
// console.log(a)

// function mystere(t) {

//    let a;
//    let b;

//    a = t[0] + t[1];
//    b = t[3] + t[0];

//    t[0] = "b" + t[0];

//    a = t[5] + a;
//    a = t[0] + a;

//    b = t[0] + b;


//    a = a + t[2];
//    b = t[4] + b;

//    return a + b;
// }
//  console.log(mystere(["a","c","k","m","o","r"]))

// function cherche(t,a){
//    for(let i=0;i<t.length;i++){
//       if( t.includes(a)){
         
//       }
//    }
// }
// cherche([15,9,10,17,8,14], 18)
// console.log("a existe")
// function somme(t){
//    let som=0;
//    for( let i=0;i<t.length;i++){
//      som+=t[i]
//    }
//    return som
// }
// console.log(somme([15,9,10,17,8,14]))
// function moyenne(t){
//    for(let i=0;i<t.length;i++){
//       somme(t)
//    }
//    return somme.(t)/t.length
// }
// console.log(moyenne([15,9,10,17,8,14]))
// let n1=Number( prompt(" entrez un  nombre"))
//  let n2=Number(prompt(" entrez un nombre"))
//   let N1;
//   let N2;
//   if(n1>n2){
//    N1=n1;
//    N2=n2
   
//   } else if(n2>n1){
//    //console.log( " égal")
//    N1=n2
//    N2=n1
//   }else{
//    console.log("rahom mtsawin")
//   }
//  console.log(" n1 la plus grand", N1)
//  console.log("n2 la plus ptit", N2)
// let a=Number(prompt(" entrez a"))

// let a=Number(prompt("entrez a"))
// let b=Number(prompt("entrez b"))
// if( a==0){
//    console.log(" pas de solution")
// } else{let x=-b/a
//  console.log(x)

// }
//  let lettre = prompt("kteb haref ")
//  if(lettre.toUpperCase==="a"||lettre.toUpperCase==="b"|| lettre.toUpperCase==="c")
//     console.log("groupe"+lettre.toUpperCase)


   // let a=Number(prompt(" entrez un nombre"))
   // let b=Number(prompt(" entrez un nombre") )
   // if( a===0 && b===0){
   //    console.log(" le produit est nul")
   // } else if( a>0 && b>0 || a<0 && b<0){
   //    console.log( " le produit est positive")
   // } else {
   //    console.log(" le produit est négative")
   // }

// let nom1= "kamali";
// let nom2= "souhaili";
// let nom3= " ahmedi";
// let nom4= "jermoun";
// let nom= prompt( " entrez un nom")
// if( nom===nom1 || nom===nom2 || nom===nom3 || nom===nom4){
//    console.log(" inscrit")
// } else {
//    let lang=prompt(" quel le langage qui vous souhaite apprendre( java ou C)")
//    if( lang==="java " || lang==="C"){
//       console.log("inscription effectuée")
//    } else {
//       console.log(" nous ne proposons pas ce langage")
//    }
// }
// let a=Number(prompt("entrez a"))
// let b=Number(prompt("entrez b"))
// let som=0
// som= a+b
// console.log(som)
// if( som>0){
//    console.log(" somme est positive")
// } else if ( som<0){
// console.log( "somme est négative")
// } else {
//    console.log("somme est nulle")
// }


// let code=Number(prompt("saisir un code( 1,2 ou 3)"))
// if( code===1 || code===2 || code===3){

//    console.log("code")
// } else {
//    console.log("erreur")
// }



// let a=Number(prompt("entrez a"))
// let b=Number(prompt("entrez b"))
// let c=Number(prompt("entrez c"))
// let delta= b*b -4*a*c
// if( delta>0 && a!=0){
//    console.log( -b+MathSqrt(delta)/2 *a && )
// }

//  let a=2;
// let b=8;
// let c=4;
//  console.log(a)
//  console.log(b)
//  console.log(c)
//  if( a== b+c || b== a+c || c== a+b){
//    console.log( a || b || c)
//  } else{
//    console.log(" nombre ne correspond pas cette condition")
//  }



   // let numph=Number(prompt( " entrez nombre de photocopie"))
   // let total ;
   // if( numph <=10){
   //    total= numph* 0.30;
      
   // } else if( numph <= 30){
   //    total= numph * 0.30 + ( numph - 10)* 0.25;
      
   // } else {
   //    total= 10 * 0.30 + 20 * 0.25 + ( numph- 30)* 0.20;
      
   // }
   // console.log("le prix total" , total,"dh")

   
//    let h=Number(prompt("rntrez un heures"))
//    let m=Number(prompt("rntrez un minutes"))
//    let s=Number(prompt("rntrez un secondes"))
//    s++
//    if( s==59){
//       s=0 
//       m++
//    if( m==59){
//       m=0
//       h++
//    
//       

//    
// }
//    }
//    console.log("le nouveau temps " ,h, "h",m,"min",s,"sec")

// let code=Number(prompt("saisir un code( 1,2 ou 3)"))
//  if( code===1){

//     console.log("code 1")
// } else if( code===2) {
//    console.log(" code 2")
//  }else if( code===3){
//    console.log("code 3")
//  }else{
//    console.log("erreur")
//  }

//  let a=4;
// let b=8;
//  let c=4;
//  console.log(a)
//   console.log(b)
//  console.log(c)
//   if( a== b+c || b== a+c || c== a+b){
// console.log( a || b || c)
//  } else{
//    console.log(" nombre ne correspond pas cette condition")
//  }

// let annee=Number(prompt(" entrez une année"))
// if((annee% 4===0 && annee% 100!==0) || annee%400==0){
//    console.log("annee est bisstextile")
// } else{
//    console.log(" annee pas bisstextile")
// }

// let a=Number(prompt("entrez a"))
//  let b=Number(prompt("entrez b"))
//  if(a>=0){
//    console.log(a)
//  } else if(a<0){
//    console.log(-a)
//  }
//  if(b>=0){
//    console.log(b)
//  } else if(b<0){
//    console.log(-b)
//  }

// let a=Number(prompt("entrez un code a"))
// if(a>=1 && a<=5){
//    let b=Number(prompt("entrez code b"))


// if( b>=a && b<=d){
// let c=Number(prompt("entrez code c"))

// if( c==321){
//    console.log("bienvenue")
// }
// }
// } else{
//    console.log("code erroné")
// }

// exo tableau 6
// let tab=[ 2,5,7,3,9]
// let paris=[];
// let impairs=[];
// for(let i=0;i<tab.length;i++){
//    if( tab[i]%2===0){
//       paris.push(tab[i])
//    } else{
//       impairs.push(tab[i])
//    }
// }
// console.log("nombre pair :", paris);
// console.log(" nombre impair :",impairs)

  // exo 7
//   let tab=[1,2,4,4,1] 
//   let x=0;
//   for( let i=0;i<tab.length;i++){
//    for(let j=i+1;j<tab.length;j++){
//       if( tab[i]===tab[j]){
//          x++
//       }
//    }
//   }
//   console.log(" nombre d'element dupliqués :" , x)
 
// exo 8
// let tab=[ ]
// let paris=0;
// let impairs=0;
// for(let i=0;i<5;i++){
//    let n=Number(prompt( " entrer un nombre"))
//    tab.push(n)
//    if( n%2===0){
//       paris++
//    } else{
//       impairs++
//    }
// }
// console.log("nombre pair :", paris);
// console.log(" nombre impair :",impairs)

// exo 9
// let tab1=[9,8,7,6,5]
// let tab2=[9,8,7,6,5]
// let egal=true;
// for(let i=0;i<5;i++){
//    if(tab1[i]!==tab2[i]){
//       egal=false;
//       break;
//    }
// }
// if( egal){
//    console.log(" les tableaux sont égaux")
// }else{
//    console.log(" les tableaux sont diffèrents")}

// les fonctions 
// exo 1
// function bonjour(){
//    console.log(" bonjour et bienvenue dans le programme! ")
// }
// bonjour()
// bonjour()
//    bonjour()

  // exo 2
//   function saluer (prenom) {
// console.log("bonjour ",prenom)
//   }
//   saluer(" hayat")
//   saluer(" hayat")
//   saluer(" hayat")
// exo 3
// function somme(a,b){
//    return a+b
// }
//       console.log(somme(4,8))

// exo 4
// let a=Number(prompt( "entrer a"))
// let b=Number(prompt( "entrer b"))
// function addition(a,b){
//    return a+b
// }
// console.log(addition(a,b))
// exo 5
// function carré(nombre){
//    return nombre*nombre
// }
// console.log( carré(9))
// exo 6 
// function estPair(nombre){
//    if( nombre%2==0){
//       return true
//    }else{
//       return false
//    }
// }
// console.log(estPair(7))
// console.log(estPair(4))
// console.log(estPair(0))
// exo 7
// function max(a,b){
//    if( a>b){
//       return a
//    }else {
//       return b
//    }
// }
// console.log(max(9,19))
// exo 8
// function moyenne(n1,n2,n3){
//    return ( n1+n2+n3)/3
// }
// console.log(moyenne(12,14,18))
// console.log(moyenne(12,16,18))
// console.log(moyenne(12,14,15))
// exo 9
// function compter(n){
//    for(let i=1;i<=n;i++){
//       console.log(i)
//    }
// }
// console.log(compter(5))
// exo 10
// function factorielle(n){
//    let result=1
//    for( let i=1;i<=n;i++){
//      result*=i 
//    }
//    return result
// }
// console.log( factorielle(5))
// exo 11
// function compterVoyelles(mot){
//    let nmbVoyelle=0
//    for( let i=0;i<mot.length;i++){
//       if( mot[i]==="a" ||mot[i]==="e" ||mot[i]==="i" ||mot[i]==="o"||mot[i]==="u" ||mot[i]==="y"){
//          nmbVoyelle++
//       }
//    }
//    return nmbVoyelle
// }
// console.log( compterVoyelles("ordinateur"))
// console.log( compterVoyelles("hayat"))

// function comptervoyelles(mot){
//     let voyelles = "aeiouy"
//     let s = 0

//     for(let i = 0; i < mot.length; i++){
//         if(voyelles.includes(mot[i])){
//             s++
//         }
//     }
//     return s
// }
// console.log(comptervoyelles("ordinateur"))
// exo 12
// function estPalindrome(mot){
//    let palindrome_mot=""
//    for( let i=(mot.lenght-1);i>=0;i--){
//        palindrome_mot+=mot[i]
//    }
//    return palindrome_mot==mot
// }
// console.log(estPalindrome("hayat"))

// exo 13
// function sommeTableau(tab){
//    let som=0
//    for (let i=0;i<tab.length;i++){
      
//       som += tab[i]
//    }
//    return som
// }
// console.log(sommeTableau([2,4,6,8]))
// exo 14
// function maxTableau(tab){
//    let max= tab[0]
//    for( let i=1;i<tab.length;i++){
//       if( tab[i]>max){
//          max=tab[i]
//       }
//    }
//   return max 
// }
// console.log(maxTableau([3,9,10,18]))
// exo callback
// function direBonjour(){
//    console.log("Bonjour");

// }
// function executerAction(x){
// x()
// }
// executerAction(direBonjour)
//exo 2
// function saluer(){
//    console.log("bienvenue")

// }
// function lancerAction(nom){
//    console.log("hayat")
// nom()
// }
// saluer(lancerAction)
// exo 3
// function addition( a,b,callback){
// let som= a+b;
// callback(som)
// }
// function afficherResultat(resultat){
//    console.log("le resultat est :" + resultat)
// }
// addition( 6,8,afficherResultat)
// exo 4
// function multiplication(a,b,callback){
//    let multiplier= a*b
//    callback(multiplier)
// }
// function afficherResultat(result){
//    console.log("le resultat est :" + result)
// }
// multiplication(3,9,afficherResultat)
// exo 6
// let noms=["sara","ali","hayat"]
// noms.forEach(function(nom){
//    console.log(nom)
// });

// exo 7
// let nombres=[7,3,6,9]
// nombres.forEach( function(nombre){
//    let n= nombre*2
//    console.log(n)
// });
// exo 8
// function verifierNombre(nombre,callback){
//    if(nombre>10){
//       callback()
      
      
//    }else{console.log("nombre est  inférieur à 10")}
// }
// function test(){
//    console.log("nombre est supérieur à 10")
// }
// verifierNombre(3,test)
// verifierNombre(12,test)
// verifierNombre(10,test)
// exo 1
// function susprise(){
//   let message=["🎉 Youpi !", "✨ Surprise !", "🎁 Cadeau !"]
//   let index=Math.floor(Math.random()*message.length)
//   console.log(message[index])
// }
// function retarder( callback,ms){
//    setInterval( callback,ms) 
      

// }
// retarder( susprise,2000)

// exo 2
// let mots=[" maison","pizza","riz","zon","table"]
// function motsAmusants(word){
//    if(word.tolawerCase.include("z")){
//       console.log(word)
//    }
// }
// mots.forEach(motsAmusants)
// exercice map 1
// let nombres=[4,6,8,3]
// let carré=nombres.map(function(n){
//    return n*n
// });
// console.log(carré)
// exo 2
// let prenoms=["ali","sara","hayat"]
// let majuscule=prenoms.map(function(x){
//    return x.toUpperCase()
// });
// console.log(majuscule)
// exo 3 
// let produits=[
//    { nom:"telephone",prix:4000},
//    {nom:"motor" ,prix:5000},
//    { nom:"casque",prix: 150}]
//    let taxe=produits.map(function(n){
//       return 
//    }

// exo 4
// let mots=[ "susprise","ordinateur","cadeau" ]
// let ajout=mots.map(function(n){
// return n + "🔥"
// })
// console.log(ajout)
// exo 5
// let nombres=[3,5,4,8,10]
// let pairs=nombres.filter( function(n){
//    return (n%2===0)
// });
// console.log(pairs)
// exo 6
// let ages=[12,19,14,20,21]
// let majeurs=ages.filter( function(n){
//    return n>=18
// });
// console.log(majeurs)
// exo 7 
// let etudiants=[
//    { nom:"ali",note:9},
//    {nom:"sara",note:14},
//    {nom:"samira",note:12}
// ]
// let notes=etudiants.filter(function(n){
//    return n.note>10
// });
// console.log(notes)
// exo 8
// let mots=["table","zone","tableau"]
// let lettre=mots.filter(function(n){
//    return n.toLowerCase().includes("a")
// });
// console.log(lettre)
// exo 9
// let nombres=[2,4,12,5]
// let som=nombres.reduce( function(acc ,n){
//    return acc+n
// },0)
// console.log(som)
// exo 10
// let nombres=[2,4,12,5]
// let multiplier =nombres.reduce( function(acc ,n){
//    return acc*n
// },1)
// console.log(multiplier)
// exo 11
// let produits=[
//    { nom:"telephone",prix:4000},
//    {nom:"motor" ,prix:5000},
//    { nom:"casque",prix: 150}]
//    let somPrix=produits.reduce(function(acc,n){
//       return acc+n.prix
//    },1)
//    console.log(somPrix)
// exo 12
// let mots=["web","table","map"]
// let compterLetlre=mots.reduce(function( acc,n){
//    return acc+n.length
// },0)
// console.log(compterLettre)
// exercices slice 1
// let fruits=["pomme","ananas","banane","orange","mangue"]
// let copie=fruits.slice(0,3);
// console.log(copie)
// exo 2
// let nombres=[4,5,7,8,9,5]
// let derniers=nombres.slice(-2);
// console.log(derniers)
// exo 3
//  let jours=[" lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"]
//  let jourWeekend =jours.slice(-2);
//  console.log(jourWeekend)
// exo 4
// let couleurs=["blue","noire","rose","rouge"]
// let supprimer=couleurs.splice(1,1);
// console.log(supprimer)
// exo 5
// let villes=["rabat","fbs","agadir"]
// villes.splice(1,0,"oujda");
// console.log(villes)
// exo 6
// let nombres=[4,7,9,8]
// nombres.splice(2,1,5)
// console.log(nombres)
// exo 7

// let prenoms=["sara","hayat","zineb"]
// prenoms.sort();
// console.log(prenoms)

// exo 8

let nombres=[1,8,3,15]
nombres.sort(function(a,b){
return a-b
});
console.log(nombres)
// exercice tableau et objet

// let couleurs=["blue","rouge","vert"]
// let [a,b,c]=couleurs;
// console.log(a)
// console.log(c)
// console.log(b)
// exo 2
// let nombres=[2,4,6,7,8]
// let [a, ,c]=nombres;
// console.log(a)
// console.log(c)
// exo 3
// let etudiant={
//    nom:"sara",age:22,ville:"rabat"
// }
// let {nom,age,ville}=etudiant;
// console.log(nom)
// console.log(age)
// console.log(ville)
// exo 4
// let produit={
//    nom: "casque",prix:100

// }
// let {nom:nomPoduit}=produit
// console.log(nomPoduit)
// exo 5
// const notes=[12,13,16,17,14,18]
// let [ permier,...rest]=notes;
// console.log(permier)
// console.log(rest)
// exo 6
// let utilisateur={
//    nom:"ali",email:"alimo12345@gmail.com",role:"programmer"
// }
// let { nom,...rest}=utilisateur;
// console.log(nom)
// console.log(rest)

// exo 7
// let A=[1,2,3]
// let B=[...A,5,4,6]
// console.log(B)
// exo 8
// let tab=[4,6,7,12]
// let copie=[...tab,8]
// console.log(tab)
// console.log(copie)
// exo 9
// user1={nom:"sara",age:24}
// user2={nom1:"ali",age2:15}
// let fusionner={ ...user1, ...user2}
// console.log(fusionner)
// exo 10
let produit={
   nom:"ordinateur",prix:2000
}


