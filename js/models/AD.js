/*
####################
#                  #
#   DEPENDANCES    #
#                  #
####################
*/
import {REGEX_NOM, REGEX_OACI, REGEX_FREQUENCE, REGEX_LONG_PISTE, 
        REGEX_ALTITUDE, REGEX_LONGITUDE, REGEX_LATITUDE} from "../globals/constantes.js";
import {round} from "../globals/fonctions.js";


/*
####################
#                  #
#     CLASSES      #
#                  #
####################
*/

export default class AD {

    #nom;
    #codeOACI;
    #frequence;
    #longueur_piste;
    #altitude;
    #longitude;
    #latitude;

    constructor(nom, codeOACI, frequence, longueur_piste, altitude, long, lat) {
        this.setNom = nom;
        this.setCodeOACI = codeOACI;
        this.setFrequence = frequence;
        this.setLongueurPiste = longueur_piste;
        this.setAltitude = altitude;
        this.setLongitude = long;
        this.setLatitude = lat;
    }


    get getNom() {
        return this.#nom;
    }

    get getCodeOACI() {
        return this.#codeOACI;
    }

    get getFrequence() {
        return this.#frequence;
    }

    get getLongueurPiste() {
        return this.#longueur_piste;
    }

    get getAltitude() {
        return this.#altitude;
    }

    get getLongitude() {
        return this.#longitude;
    }

    get getLatitude() {
        return this.#latitude;
    }

    get getCoordonnees() {
        return [this.#longitude, this.#latitude];
    }


    set setNom(nom) {
        if (REGEX_NOM.test(nom)) {
            this.#nom = nom;
        }
        else {
            return false;
        }
    }

    set setCodeOACI(codeOACI) {
        if (REGEX_OACI.test(codeOACI)) {
            this.#codeOACI = codeOACI;
        }
        else {
            return false;
        }
    }

    set setFrequence(frequence) {
        if (REGEX_FREQUENCE.test(frequence)) {
            this.#frequence = frequence;
        }
        else {
            return false;
        }
    }

    set setLongueurPiste(longueur_piste) {
        if (REGEX_LONG_PISTE.test(longueur_piste)) {
            this.#longueur_piste = longueur_piste;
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
}