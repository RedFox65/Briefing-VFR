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
import {affichage_fen_infos_AD} from '../controllers/app.js';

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
        popup_container.classList.add("popup");
        const p_infos = document.createElement("p");
        p_infos.innerHTML = `<b>${this.#AD.getNom} (${this.#AD.getCodeOACI})</b>
                            <br>Tour : ${this.#AD.getFrequence} MHz
                            <br>Alt : ${this.#AD.getAltitude} ft
                            <br>long. Piste : ${this.#AD.getLongueurPiste} m`;

        const btn_container = document.createElement("div");
        const metar_btn = document.createElement("button");
        const notam_btn = document.createElement("button");
        const taf_btn = document.createElement("button");

        metar_btn.textContent = "METAR";
        notam_btn.textContent = "NOTAM";
        taf_btn.textContent = "TAF";

        metar_btn.addEventListener("click", () => {affichage_fen_infos_AD(0, this.#AD.getCodeOACI)});
        notam_btn.addEventListener("click", () => {affichage_fen_infos_AD(1, this.#AD.getCodeOACI)});
        taf_btn.addEventListener("click", () => {affichage_fen_infos_AD(2, this.#AD.getCodeOACI)});
        
        // Fermeture de la fenêtre infos AD
        const close_fen_infos_AD = document.images["close-fen-infos-AD"];
        close_fen_infos_AD.addEventListener("click", () => {affichage_fen_infos_AD(4)});

        btn_container.appendChild(metar_btn);
        btn_container.appendChild(notam_btn);
        btn_container.appendChild(taf_btn);
        popup_container.appendChild(p_infos);
        popup_container.appendChild(btn_container);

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

    setMarqueurColor(couleur = "#0055ff") {
        const svg = this.#marqueur_geo.getElement().querySelector('svg');

        if (svg) {
            svg.querySelectorAll('g')[2].setAttribute('fill', couleur);
        }
        return this;
    }

    setMarqueurScale(echelle = 1) {
        const svg = this.#marqueur_geo.getElement().querySelector('svg');
        
        if (svg) {
            svg.setAttribute('width', 27 * echelle);
            svg.setAttribute('height', 41 * echelle);
        }
        return this;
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