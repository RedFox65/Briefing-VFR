/*
####################
#                  #
#   DEPENDANCES    #
#                  #
####################
*/
// MapLibreGl
import * as maplibregl from 'https://unpkg.com/maplibre-gl@6.13.0/dist/maplibre-gl.mjs';
import AD from "./AD.js";
import MarqueurAD from "./MarqueurAD.js";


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

let liste_AD = [];
let liste_marqueursAD = []
let AD_affiche = true;


/*
####################
#                  #
#    FONCTIONS     #
#                  #
####################
*/

function initialiserCarte() {

    const MAP = new maplibregl.Map({
        container: 'map',
        style: styleIgn,
        center: [2.3, 46.6],
        zoom: 5.3
    });


    // Commandes de zoom et de rotations
    MAP.addControl(
        new maplibregl.NavigationControl(),
        "top-right"
    );
    
    // Échelle en milles nautiques (NM)
    MAP.addControl(
        new maplibregl.ScaleControl({maxWidth: 100, unit: "nautical"})
    );


    MAP.on("load", () => {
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


    // #################### CREATION ET AFFICHAGE DES MARQUEURS D'AERODROMES ####################

    // Création des AD
    liste_AD.push(new AD("Lannion", "LFRO", "118.405", 1600, 290, -3.4745, 48.7549));
    liste_AD.push(new AD("Vannes", "LFRV", "122.605", 1500, 440, -2.724, 47.7233));

    // Création des marqueurs
    liste_marqueursAD.push(new MarqueurAD(liste_AD[0]));
    liste_marqueursAD.push(new MarqueurAD(liste_AD[1]));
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

initialiserCarte();