/*
####################
#                  #
#   DEPENDANCES    #
#                  #
####################
*/
// MapLibreGl
import * as maplibregl from 'https://unpkg.com/maplibre-gl@6.13.0/dist/maplibre-gl.mjs';
import AD from "../models/AD.js";
import MarqueurAD from "../models/MarqueurAD.js";
import CoordinatesPoint from '../models/CoordinatesPoint.js';


/*
####################
#                  #
#    CONSTANTES    #
#                  #
####################
*/

const ignHost = "https://data.geopf.fr/";
const styleIgn = ignHost + "annexes/ressources/vectorTiles/styles/PLAN.IGN/standard.json";

// Point d'entrée privé avec la clé de référence IGN pour les données SCAN
const wmtsOaciEndpoint = "private/wmts?apikey=ign_scan_ws&";


/*
####################
#                  #
#    VARIABLES     #
#                  #
####################
*/

// Liste faisant référence à tous les AD existants
export let liste_OACI = [];

let liste_AD = [];
let liste_marqueursAD = []
let AD_affiche = true;

let mode_mesure = false;
let liste_mesure_selection = [];


/*
####################
#                  #
#    FONCTIONS     #
#                  #
####################
*/

async function createAD() {

    /*#################### Recuperer la liste des AD stockés ####################*/
    // Chemin depuis index.html
    let file_AD = await fetch("data/aerodromes/aerodromes.json");
    let liste_AD_file = await file_AD.json();

    /*#################### Creation des aerodromes à partir des infos recuperees ####################*/
    // Transformation en Objet pour permettre le parcours
    for (let [OACI, infos_AD] of Object.entries(liste_AD_file)) {
        // Ajout des AD dans la liste
        liste_AD.push(new AD(infos_AD[0], infos_AD[1], infos_AD[2], infos_AD[3], 
                             infos_AD[4], infos_AD[5], infos_AD[6]));
        
        // Ajout de la référence (OACI) du nouvel AD créé
        liste_OACI.push(infos_AD[1]);
    }
}


function toggleMesureMode(event, map) {

    if (event.target.checked) {
        mode_mesure = true;
    }
    else {
        mode_mesure = false;
        // Supprimer les marqueurs autres que ceux des AD
        for (let marqueur of liste_mesure_selection) {
            if (marqueur instanceof CoordinatesPoint) {
                marqueur.masquerMarqueurGeo();
            }
            else if (marqueur instanceof MarqueurAD) {
                marqueur.setMarqueurColor();
            }
        }
        // Nettoyer la liste pour la prochaine selection
        liste_mesure_selection = [];
    }

    // Modification aspect du curseur
    map.getCanvas().style.cursor = mode_mesure ? 'crosshair' : '';
}


function ajouterPointDeMesure(point) {

    let ind_point = liste_mesure_selection.indexOf(point, 0);
    let nb_elements;

    // Ajout du point à la liste de calcul si non présent, supprime sinon
    if (ind_point === -1) {
        // Ajout du point
        liste_mesure_selection.push(point);
        nb_elements = liste_mesure_selection.length;

        // Changer les couleurs des marqueurs pour faire un départ et une arrivée
        if (nb_elements >= 2) {
            liste_mesure_selection[nb_elements - 1].setMarqueurColor("#ff0000");
            liste_mesure_selection[nb_elements - 2].setMarqueurColor("#047857");
        }
        else {
            // Si il n'y a qu'un seul point, dépar tpar défaut
            liste_mesure_selection[0].setMarqueurColor("#047857")
        }
    }
    else {
        // Suppression du point (renvoie un tableau donc on garde que le premier elem)
        let point_supp = liste_mesure_selection.splice(ind_point, 1)[0];
        
        if (point_supp instanceof MarqueurAD) {
            point_supp.setMarqueurColor();
        }
        else if (point_supp instanceof CoordinatesPoint) {
            point_supp.masquerMarqueurGeo();
        }
    }

    if (nb_elements >= 2) {
        // calculer les distances des deux derniers points ajoutés
        let avant_dernier_point = liste_mesure_selection[nb_elements - 2];
        let dernier_point = liste_mesure_selection[nb_elements - 1];
        
        alert(avant_dernier_point.distanceTo(dernier_point));
    }
}


export async function initialiserCarte() {

    const MAP = new maplibregl.Map({
        container: 'map',
        style: styleIgn,
        center: [2.3, 46.6],
        zoom: 5.3
    });


    // Commandes de zoom et de rotations
    MAP.addControl(
        new maplibregl.NavigationControl(),
        "bottom-right"
    );
    
    // Échelle en milles nautiques (NM)
    MAP.addControl(
        // Échelle en milles nautiques (NM)
        // new maplibregl.ScaleControl({maxWidth: 100, unit: "nautical"})
        // Échelle en kilomètres (KM)
        new maplibregl.ScaleControl({maxWidth: 100, unit: "metric"})
    );


    await MAP.on("load", () => {
        // URL WMTS de la couche SCAN-OACI (format JPEG)
        const oaciUrl = ignHost + wmtsOaciEndpoint +
        "SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
        "&LAYER=GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN-OACI" +
        "&STYLE=normal" +
        "&TILEMATRIXSET=PM" +
        "&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}" +
        "&FORMAT=image/jpeg";
        
        MAP.addSource("source-oaci", {
            type: "raster",
            tiles: [oaciUrl],
            tileSize: 256,
            minzoom: 6, // évite les erreur 404 en dessous du zoom 6
            maxzoom: 11, // évite les tuiles blanches au-delà du zoom 11
            bounds: [-5.5, 41.0, 10.0, 51.5], // ne charge les tuiles que sur la France (évite les 404 hors zone)
            attribution: "© IGN / SIA - Géoplateforme"
        });

        // Forcer l'icône d'informations maplibre fermé au démarage
        const infos_maplibre = document.querySelector('.maplibregl-ctrl-attrib');
        if (infos_maplibre) {
            infos_maplibre.classList.remove('maplibregl-compact-show');
            infos_maplibre.removeAttribute('open');
        }

        MAP.addLayer({
            id: "couche-oaci",
            type: "raster",
            source: "source-oaci",
            paint: {
            "raster-opacity": 1
            }
        });
    });

    // Récupérer les coordonnées de la souris
    MAP.on("mousemove", (coord) => {
        let longitude = Math.round(coord.lngLat.lng * 10000) / 10000;
        let latitude = Math.round(coord.lngLat.lat * 10000) / 10000;
        document.getElementById("coordinates").textContent = `long: ${longitude}, lat: ${latitude}`;
    });


    // #################### GESTION DE LA COUCHE OACI ####################

    // Afficher / masquer la couche OACI
    document.getElementById("toggle-oaci").addEventListener("change", (e) => {
        if (MAP.getLayer("couche-oaci")) {
            MAP.setLayoutProperty("couche-oaci", "visibility", e.target.checked ? "visible" : "none");
        }
    });

    // Afficher / masquer les marqueurs des aérodromes
    document.getElementById("toggle-marqueurs").addEventListener("change", (e) => {
        if (AD_affiche) {
            MarqueurAD.masquerAllMarqueursGeo(liste_marqueursAD);
            AD_affiche = false;
        }
        else {
            MarqueurAD.afficherAllMarqueursGeo(liste_marqueursAD, MAP);
            AD_affiche = true;
        }
    });

    /*
    // Régler la transparence de la carte OACI
    document.getElementById("opacite-oaci").addEventListener("input", (e) => {
        if (MAP.getLayer("couche-oaci")) {
            MAP.setPaintProperty("couche-oaci", "raster-opacity", parseFloat(e.target.value));
        }
    });
    */

    /*==================== Ajout d'écouteurs sur la carte pour le mode mesure ====================*/
    MAP.getContainer().addEventListener("click", (event) => {
        if (!mode_mesure) return;

        // Vérifier si un marqueur est cliqué
        const marqueur_clique = event.target.closest(".maplibregl-marker");

        if ((marqueur_clique !== null) && (marqueur_clique.marqueur_instance instanceof MarqueurAD)) {
            // Stop la suite du clic sur la carte pour ne pas afficher la popup
            event.stopImmediatePropagation();
            // Mettre le marqueur en évidence
            marqueur_clique.marqueur_instance.setMarqueurColor("#ff0000");
            // Ajout de l'instance du point à la liste qui contient les points à calculer
            ajouterPointDeMesure(marqueur_clique.marqueur_instance);
        }
        else if ((marqueur_clique !== null) && (marqueur_clique.marqueur_instance instanceof CoordinatesPoint)) {
            // Stop la suite du clic sur la carte pour ne pas afficher la popup
            event.stopImmediatePropagation();
            // Ajout de l'instance du point à la liste qui contient les points à calculer
            ajouterPointDeMesure(marqueur_clique.marqueur_instance);
        }
    }, true); // Active le mode capture du bubbling

    // Si l'élément cliqué n'est pas un marqueur AD
    MAP.on('click', (event) => {
        if (!mode_mesure) return;

        // Creation d'un point et d'un marqueur aux coordonnees selectionnees
        let point_coordonnees = new CoordinatesPoint(event.lngLat.lng, event.lngLat.lat);
        point_coordonnees.creerMarqueurGeo();
        point_coordonnees.afficherMarqueurGeo(MAP);

        // Ajout de ce nouveau point à la liste qui contient les points à calculer
        ajouterPointDeMesure(point_coordonnees);
    });
    /*============================================================================================*/

    // Afficher / masquer les marqueurs des aérodromes
    document.getElementById("toggle-mode-mesure").addEventListener("change", (event) => {toggleMesureMode(event, MAP)});


    // #################### CREATION ET AFFICHAGE DES MARQUEURS D'AERODROMES ####################

    // Création des AD
    await createAD();

    // Création des marqueurs
    for (let AD of liste_AD) {
       await liste_marqueursAD.push(new MarqueurAD(AD)); 
    }
    MarqueurAD.creerAllMarqueursGeo(liste_marqueursAD);

    // Affichage les marqueurs
    MarqueurAD.afficherAllMarqueursGeo(liste_marqueursAD, MAP);

}


/*
####################
#                  #
#    PROGRAMME     #
#    PRINCIPAL     #
#                  #
####################
*/

// initialiserCarte();