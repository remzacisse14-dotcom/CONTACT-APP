const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("telephone");
const id = document.getElementById("id");
const btnAjout = document.getElementById("btn-ajout");
const liste = document.getElementsByTagName("tbody")[0];
let pageActuelle = 0;
const parPage = 5;
const recherche = document.getElementById("recherche");
const btnSuivant = document.getElementById("btn-suivant");
const btnPrecedent = document.getElementById("btn-precedent");
const infoPage = document.getElementById("info-page");

recherche.addEventListener("keyup", () => {
    pageActuelle = 0;
    lister();
});

btnSuivant.onclick = () => { pageActuelle++; lister(); };
btnPrecedent.onclick = () => { pageActuelle--; lister(); };
//let numero=0;
let tabcontact = [];
// blur s'applique a la sortit d un champ
//onblur <- sortie de champ
//onkeyup <- appui de touche du clavier
tel.addEventListener("blur", () => verifTel());
tel.addEventListener("keyup", () => verifTel());
nom.addEventListener("keyup",(e) =>{
   if((e.key>='a' && e.key<='z') || (e.key>='A' && e.key<='Z')){
    nom.style.borderColor="grey";
   }
   else{
    nom.style.borderColor="red";
   }
})

function verifTel() {
    //isNaN est un boolen is not a number
    if (isNaN(tel.value) == false && tel.value.length == 9) {
        tel.style.borderColor = "green";
    }
    else {
        tel.style.borderColor = "red";


    }
}
btnAjout.onclick = function () {
    //VERIFIER QUE TOUS LES CHAMPS SONT REMPLIS
    if (prenom.value.trim() == "" || nom.value.trim() == "" || tel.value.trim() == "") {
        alert('tous les champs sont obligatoires');
    }
    // AJOUT DES ELEMENTS DANS LE TABLEAU
    else {
        //numero++;
        let c = {
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            tel: tel.value.trim()
        };
        // si le champs id est vide ,on est en mode ajout
        if (id.value == "") {
            tabcontact.push(c);
        }
        else {
            tabcontact[id.value] = c;
            id.value = "";
            btnAjout.innerText = "Ajouter";
        }
        // Appelle de la fonction lister pour raffraichir le tableau HTML
        lister();
        // VIDER LES CHAMPS
        prenom.value = "";
        nom.value = "";
        tel.value = "";
    }

}
function supprimer(indice) {
    if (confirm("Voulez vous supprimer ce contact")) {
        //splice permet de supprimer un ou des elements a partir de l'indice
        tabcontact.splice(indice, 1);
        lister();
    }

}

    function lister() {
    liste.innerHTML = "";

    let motRecherche = recherche.value.trim();
    let contactsFiltres = tabcontact;

    if (motRecherche.length >= 3) {
        contactsFiltres = tabcontact.filter((c) =>
            c.nom.toLowerCase().startsWith(motRecherche.toLowerCase()) ||
            c.prenom.toLowerCase().startsWith(motRecherche.toLowerCase()) ||
            c.tel.toLowerCase().startsWith(motRecherche.toLowerCase())
        );
    }

    const totalPages = Math.ceil(contactsFiltres.length / parPage);
    if (pageActuelle >= totalPages && totalPages > 0) pageActuelle = totalPages - 1;
    if (pageActuelle < 0) pageActuelle = 0;

    const debut = pageActuelle * parPage;
    const contactsPage = contactsFiltres.slice(debut, debut + parPage);

    contactsPage.forEach((element, i) => {
        const indexReel = tabcontact.indexOf(element);
        liste.innerHTML += `
            <tr>
                <td>${debut + i + 1}</td>
                <td>${element.prenom}</td>
                <td>${element.nom}</td>
                <td>${element.tel}</td>
                <td>
                    <button class="btn btn-sm btn-outline-warning" onclick="modifier('${indexReel}')">✏</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="supprimer('${indexReel}')">❌</button>
                </td>
            </tr>`;
    });

    infoPage.innerText = totalPages > 0 ? `Page ${pageActuelle + 1} / ${totalPages}` : "Aucun résultat";
    btnPrecedent.disabled = pageActuelle === 0;
    btnSuivant.disabled = pageActuelle >= totalPages - 1;
}

function modifier(indice) {
    //ici on fait le remplissage du formulaire apres un clic du boutton modifier sur une ligne (indice) du tableau
    prenom.value = tabcontact[indice].prenom;
    nom.value = tabcontact[indice].nom;
    tel.value = tabcontact[indice].tel;
    id.value = indice;
    //innerText pour changer le texte
    btnAjout.innerText = "Modifier";
}