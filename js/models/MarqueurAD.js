/*
####################
#                  #
#   DEPENDANCES    #
#                  #
####################
*/
import * as maplibregl from 'https://unpkg.com/maplibre-gl@6.13.0/dist/maplibre-gl.mjs';
import {R_TERRE} from "../globals/constantes.js";
import {degToRad, round} from "../globals/fonctions.js";
import CoordinatesPoint from './CoordinatesPoint.js';

/*
####################
#                  #
#     CLASSES      #
#                  #
####################
*/

export default class MarqueurAD{

    #AD;
    #popup_infos;
    #marqueur_geo;
    marqueur_instance;

    constructor(aerodrome) {
        this.#AD = aerodrome;
    }


    get getAD() {
        return this.#AD;
    }

    get getPopupInfos() {
        return this.#popup_infos;
    }

    get getMarqueurGeo() {
        return this.#marqueur_geo;
    }


    #creerContenuPopup() {
        // Creation du bloc d'infos
        const popup_container = document.createElement("div");
        const p_infos = document.createElement("p");
        p_infos.innerHTML = `<b>${this.#AD.getNom} (${this.#AD.getCodeOACI})</b>
                            <br>Tour : ${this.#AD.getFrequence} MHz
                            <br>Alt : ${this.#AD.getAltitude} ft
                            <br>long. Piste : ${this.#AD.getLongueurPiste} m`;

        popup_container.appendChild(p_infos);

        return popup_container;
    }

    #creerPopupInfos() {

        const popup_container = this.#creerContenuPopup();

        // Creation de la popup
        this.#popup_infos = new maplibregl.Popup({ offset: 25 })
        .setDOMContent(popup_container);
    }

    creerMarqueurGeo(color = "#0055ff") {
        this.#creerPopupInfos();

        this.#marqueur_geo = new maplibregl.Marker({ color: color })
        .setLngLat([this.#AD.getLongitude, this.#AD.getLatitude])
        .setPopup(this.#popup_infos);

        // Assignation du marker (<div>) à cette objet (lien entre l'affichage du marker et l'instance)
        this.#marqueur_geo.getElement().marqueur_instance = this;
    }

    afficherMarqueurGeo(map) {
        this.#marqueur_geo.addTo(map);
    }

    masquerMarqueurGeo() {
        this.#marqueur_geo.remove();
    }

    afficherPopup() {
        this.#marqueur_geo.togglePopup();
    }

    distanceTo(point) {
        // Aerodrome de depart
        let pointA = this.#AD;
        // Longitudes et Latitudes de l'aerodrome de depart
        let longA = degToRad(pointA.getLongitude);
        let latA = degToRad(pointA.getLatitude);

        if (point instanceof MarqueurAD) {
            // Aerodrome d'arrivee
            let pointB = point.getAD;
            // Longitudes et Latitudes de l'aerodrome d'arrivee
            var longB = degToRad(pointB.getLongitude);
            var latB = degToRad(pointB.getLatitude);
        }
        else if (point instanceof CoordinatesPoint) {
            // Aerodrome d'arrivee
            let pointB = point;
            // Longitudes et Latitudes de l'aerodrome d'arrivee
            var longB = degToRad(pointB.getLongitude);
            var latB = degToRad(pointB.getLatitude);
        }
        else {
            return false;
        }
        
        let angle_pA_pB;
        let distance_A_B;

        // Calcul de l'angle entre le point A et B (en radians)
        angle_pA_pB = Math.sin(latA) * Math.sin(latB) + 
                      Math.cos(latA) * Math.cos(latB) * Math.cos(longB - longA);

        // Ajout de bornes car la fonction arccosinus est définis sur [-1, 1] (sinon retourne NaN)
        angle_pA_pB = Math.acos(Math.min(1, Math.max(-1, angle_pA_pB)));
        
        // Calcul de la distante finale (la plus courte), arrondi aux dixièmes
        distance_A_B = R_TERRE * angle_pA_pB;
        distance_A_B = round(distance_A_B, 10);

        return distance_A_B;
    }


    static creerAllMarqueursGeo(liste_marqueurs) {
        for (let ind = 0; ind < liste_marqueurs.length; ind++) {
            liste_marqueurs[ind].creerMarqueurGeo();
        }
    }

    static afficherAllMarqueursGeo(liste_marqueurs, map) {
        for (let ind = 0; ind < liste_marqueurs.length; ind++) {
            liste_marqueurs[ind].getMarqueurGeo.addTo(map);
        }
    }

    static masquerAllMarqueursGeo(liste_marqueurs) {
        for (let ind = 0; ind < liste_marqueurs.length; ind++) {
            liste_marqueurs[ind].getMarqueurGeo.remove();
        }
    }

    static allDistanceTo(liste_) {

    }
}