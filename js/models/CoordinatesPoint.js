/*
####################
#                  #
#   DEPENDANCES    #
#                  #
####################
*/
import * as maplibregl from 'https://unpkg.com/maplibre-gl@6.13.0/dist/maplibre-gl.mjs';
import {REGEX_NOM, REGEX_LONGITUDE, REGEX_LATITUDE, REGEX_ALTITUDE, R_TERRE} from "../globals/constantes.js";
import {degToRad, round} from "../globals/fonctions.js"
import MarqueurAD from "./MarqueurAD.js";


/*
####################
#                  #
#     CLASSES      #
#                  #
####################
*/

export default class CoordinatesPoint {

    #nom;
    #longitude;
    #latitude;
    #altitude;
    #popup_infos;
    #marqueur_geo;
    marqueur_instance

    constructor(longitude, latitude) {
        this.setLongitude = longitude;
        this.setLatitude = latitude;
    }


    get getNom() {
        return this.#nom;
    }

    get getLongitude() {
        return this.#longitude;
    }

    get getLatitude() {
        return this.#latitude;
    }

    get getAltitude() {
        return this.#altitude;
    }

    get getPopupInfos() {
        return this.#popup_infos;
    }

    get getMarqueurGeo() {
        return this.#marqueur_geo;
    }

    set setNom(nom) {
        if (REGEX_NOM.test(nom)) {
            this.#nom = nom;
        }
        else {
            return false;
        }
    }

    set setLongitude(longitude) {
        // Arrondi aux dix-millièmes pour avoir une précision d'environ 10 mètres
        longitude = round(longitude, 10000);

        if (REGEX_LONGITUDE.test(longitude)) {
            this.#longitude = longitude;
        }
        else {
            return false;
        }
    }

    set setLatitude(latitude) {
        // Arrondi aux dix-millièmes pour avoir une précision d'environ 10 mètres
        latitude = round(latitude, 10000);

        if (REGEX_LATITUDE.test(latitude)) {
            this.#latitude = latitude;
        }
        else {
            return false;
        }
    }

    set setAltitude(altitude) {
        if (REGEX_ALTITUDE.test(altitude)) {
            this.#altitude = altitude;
        }
        else {
            return false;
        }
    }

    #creerContenuPopup() {
        // Creation du bloc d'infos
        const popup_container = document.createElement("div");
        const p_infos = document.createElement("p");
        p_infos.innerHTML = `<b>${this.#nom}</b>
                            <br>Alt : ${this.#altitude} ft
                            <br>Longitude : ${this.#longitude}
                            <br>Latitude : ${this.#latitude}`;

        popup_container.appendChild(p_infos);

        return popup_container;
    }

    #creerPopupInfos() {

        const popup_container = this.#creerContenuPopup();

        // Creation de la popup
        this.#popup_infos = new maplibregl.Popup({ offset: 25 })
        .setDOMContent(popup_container);
    }

    creerMarqueurGeo(color = "#ff0000") {
        this.#creerPopupInfos();

        this.#marqueur_geo = new maplibregl.Marker({ color: color })
        .setLngLat([this.#longitude, this.#latitude])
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

    setMarqueurColor(couleur = "#ff0000") {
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

    distanceTo(point) {
        // Aerodrome de depart
        // Longitudes et Latitudes de l'aerodrome de depart
        let longA = degToRad(this.#longitude);
        let latA = degToRad(this.#latitude);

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
}