/*
####################
#                  #
#   DEPENDANCES    #
#                  #
####################
*/
import {liste_OACI} from "./map.js";


/*
####################
#                  #
#    FONCTIONS     #
#                  #
####################
*/

function affichage_fen_infos(ind_btn) {
    /*--------- Affichage Fenêtre d'information (aside) ---------*/

    let types_infos = ["Carte VAC", "SUP-AIP", "METAR", "TAF", "TEMSI", "WINTEM", ""];

    let balise_aside = document.getElementById("fen-infos");
    let title_type = document.getElementById("type_infos");

    // On vérifie que l'élément existe bien
    if (balise_aside) {
        // L'action est différente si le bouton fermer est cliqué
        if (types_infos[ind_btn] === "") {
            balise_aside.classList.add("hidden");
        }
        else {
            title_type.textContent = types_infos[ind_btn];
            balise_aside.classList.remove("hidden");

            // Importation des données aéronautiques en fonction du type choisit
            importerInfosByType(title_type.textContent);
        }
    } else {
        console.error("L'élément portant l'ID #fen-infos n'a pas été trouvé dans la page.");
    }
}


function affichage_fen_notam() {
    /*--------- Affichage Fenêtre NOTAM (aside) ---------*/

    let balise_aside = document.getElementById("fen-notam");

    // On vérifie que l'élément existe bien
    if (balise_aside) {
        // L'action est différente si le bouton fermer est cliqué
        balise_aside.classList.toggle("hidden");
    
    } else {
        console.error("L'élément portant l'ID #fen-notam n'a pas été trouvé dans la page.");
    }
}

function chargerCartesVac() {
    const liste_vac = document.querySelector("#fen-infos-donnees > .list-donnees");
    
    let liste_OACI_sorted = liste_OACI.toSorted();

    for (let code_OACI of liste_OACI_sorted) {
        const li = document.createElement("li");
        const a = document.createElement("a");

        li.classList.add("nom-donnee");
        a.href = `data/aerodromes/cartes-vac/${code_OACI}.pdf`;
        a.textContent = code_OACI;

        li.appendChild(a);
        liste_vac.appendChild(li);
    }
}

function chargerVide() {
    const liste_vide = document.querySelector("#fen-infos-donnees > .list-donnees");

    // Sans paramètres, supprime tous les enfants
    liste_vide.replaceChildren()
}

function importerInfosByType(type) {
    
    switch (type) {

        case "Carte VAC":
            chargerVide();
            chargerCartesVac();
            break;

        case "SUP-AIP":
            chargerVide();
            break;

        case "METAR":
            chargerVide();
            break;

        case "TAF":
            chargerVide();
            break;

        case "TEMSI":
            chargerVide();
            break;

        case "WINTEM":
            chargerVide();
            break;

        default:
            chargerVide();
    }
}

export function initialisationBtnAndInfos() {
    const btn_fen_infos = document.querySelectorAll(".actions-fen-infos");
    const btn_fen_notam = document.querySelectorAll("#btn-notam, #close-fen-notam");

    const menu_deroulant_carte = document.getElementById("menu-deroulant-carte");
    const sous_menu_carte = document.getElementById("sous-menu-carte");

    const menu_burger_btn_infos = document.images["menu-burger-btn-infos"];

    const menu_deroulant_avertissement = document.images["menu-deroulant-avertissement"];
    const avertissement_paragraphe = document.querySelector(".avertissement");


    /*#################### AJOUT DES DÉCLENCHEURS ####################*/

    // Détecteur d'évènement sur les boutons d'infos aéro
    btn_fen_infos.forEach((btn, ind) => {
        btn.addEventListener("click", () => {affichage_fen_infos(ind)});
    });


    // Détecteur d'évènement sur le bouton NOTAM
    btn_fen_notam.forEach(btn => {
        btn.addEventListener("click", affichage_fen_notam);
    });


    // Détecteur d'évènement sur le menu déroulant des contrôles de la carte (mobile)
    menu_deroulant_carte.addEventListener("click", () => {
        menu_deroulant_carte.classList.toggle("open");
        sous_menu_carte.classList.toggle("open");
    });

    // Détecteur d'évènement sur le menu burger des boutons d'infos aéro (mobile)
    menu_burger_btn_infos.addEventListener("click", () => {
        if (menu_burger_btn_infos.getAttribute("src") === "images/svg/menu.svg") {
            menu_burger_btn_infos.src = "images/svg/x.svg"
        }
        else {
            menu_burger_btn_infos.src = "images/svg/menu.svg"
        }

        for (let btn_infos of btn_fen_infos) {
            btn_infos.classList.toggle("open");
        }
    })

    // Détecteur d'évènement sur le menu déroulant du paragraphe d'avertissement (mobile)
    menu_deroulant_avertissement.addEventListener("click", () => {
        avertissement_paragraphe.classList.toggle("open");
    })
}


/*
####################
#                  #
#    PROGRAMME     #
#    PRINCIPAL     #
#                  #
####################
*/