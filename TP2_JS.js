const nomprod=document.body.querySelector("#nomprod");
const qntprod=document.body.querySelector("#qntprod");
const addbtnn=document.body.querySelector("#addbtn");
const prodlist=document.body.querySelector("#listprod");
const paniervide=document.body.querySelector("#panierVide");
const totalspan=document.body.querySelector("#total");
let total=0;
//update de l'affichade d total
function majTotal(){
totalspan.textContent=total;}
//affiche ou supp du message
function verifierpanier(){
   if(prodlist.children.length===0){
    document.body.appendChild(paniervide);
    }else{
        paniervide.remove();
    }
}

addbtnn.addEventListener("click",()=>{
    const prodtext=nomprod.value;
    let qntnbr=+qntprod.value;//conversion
    if(prodtext==="" || qntnbr<=0){
        alert("Veuillez entre un produit !");
        return;
    }

const li=document.createElement("li");
const spanNom=document.createElement("span");
spanNom.textContent=prodtext + " ";
const spanQte=document.createElement("span");
spanQte.textContent=qntnbr;

const btnplus=document.createElement("button");
btnplus.textContent="+";
const btnmoins=document.createElement("button");
btnmoins.textContent="-";
const btnsupp=document.createElement("button");
btnsupp.textContent="supprimer"
btnplus.addEventListener("click",()=>{
    qntnbr++;
    spanQte.textContent=qntnbr;
    total++;
    majTotal();
   // totalspan.textContent=total;

});
btnmoins.addEventListener("click",()=>{
    if(qntnbr>1){
   qntnbr--;
    spanQte.textContent=qntnbr;
  total--;
    majTotal();
  // totalspan.textContent=total;
    }
});

btnsupp.addEventListener("click",()=>{
    total-=qntnbr;
   li.remove();
    majTotal();
 //  totalspan.textContent=total;
    verifierpanier();
 /*  if(paniervide.children.length===0){
    document.body.appendChild(paniervide);
   }*/

});

 li.appendChild(spanNom);
 li.appendChild(spanQte);
 li.appendChild(btnplus);
 li.appendChild(btnmoins);
 li.appendChild(btnsupp);

 prodlist.appendChild(li);

 total+=qntnbr;
 majTotal();
 //totalspan.textContent=total;
 verifierpanier();
/*if(prodlist.children.length>0){
    paniervide.remove();
   }*/
 nomprod.value="";
 qntprod.value="";
});