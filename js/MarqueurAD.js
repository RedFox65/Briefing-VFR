/*
####################
#                  #
#   DEPENDANCES    #
#                  #
####################
*/
import * as maplibregl from 'https://unpkg.com/maplibre-gl@6.13.0/dist/maplibre-gl.mjs';


/*
####################
#                  #
#     CLASSES      #
#                  #
####################
*/

export default class MarqueurAD {

    #AD;
    #popup_infos;
    #marqueur_geo;

    constructor(aerodrome) {
        this.#AD = aerodrome;
    }


    get getAD() {
        return this.#AD;
    }

    get getPopUpInfos() {
        return this.#popup_infos;
    }

    get getMarqueurGeo() {
        return this.#marqueur_geo;
    }


    #creerPopUpInfos() {
        this.#popup_infos = new maplibregl.Popup({ offset: 25 })
        .setHTML(`<b>${this.#AD.getNom} (${this.#AD.getCodeOACI})</b>
                  <br>Tour : ${this.#AD.getFrequence} MHz
                  <br>Alt : ${this.#AD.getAltitude} ft
                  <br>long. Piste : ${this.#AD.getLongueurPiste} m`);
    }

    creerMarqueurGeo() {
        this.#creerPopUpInfos();

        this.#marqueur_geo = new maplibregl.Marker({ color: '#0055ff' })
        .setLngLat([this.#AD.getLongitude, this.#AD.getLatitude])
        .setPopup(this.#popup_infos);
    }

    afficherMarqueurGeo(map) {
        this.#marqueur_geo.addTo(map);
    }

    masquerMarqueurGeo() {
        this.#marqueur_geo.remove();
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
}