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
        let regex = /^[a-zA-ZÀ-ÿ\ \-']+$/gm;

        if (regex.test(nom)) {
            this.#nom = nom;
        }
        else {
            return false;
        }
    }

    set setCodeOACI(codeOACI) {
        let regex = /^LF[A-Z]{2}$/gm;

        if (regex.test(codeOACI)) {
            this.#codeOACI = codeOACI;
        }
        else {
            return false;
        }
    }

    set setFrequence(frequence) {
        let regex = /^1[0-9]{2}.[0-9]{3}$/gm;

        if (regex.test(frequence)) {
            this.#frequence = frequence;
        }
        else {
            return false;
        }
    }

    set setLongueurPiste(longueur_piste) {
        let regex = /^[1-9][0-9]{2,3}$/gm;

        if (regex.test(longueur_piste)) {
            this.#longueur_piste = longueur_piste;
        }
        else {
            return false;
        }
    }

    set setAltitude(altitude) {
        let regex = /^[1-9]{1}[0-9]{1,3}$/gm;

        if (regex.test(altitude)) {
            this.#altitude = altitude;
        }
        else {
            return false;
        }
    }

    set setLongitude(longitude) {
        let regex = /^[\-]?[0-9]{1,3}\.[0-9]{1,4}$/gm;

        // Arrondi aux dix-millièmes pour avoir une précision d'environ 10 mètres
        longitude = Math.round(longitude * 10000) / 10000;

        if (regex.test(longitude)) {
            this.#longitude = longitude;
        }
        else {
            return false;
        }
    }

    set setLatitude(latitude) {
        let regex = /^[\-]?[0-9]{1,3}\.[0-9]{1,4}$/gm;

        // Arrondi aux dix-millièmes pour avoir une précision d'environ 10 mètres
        latitude = Math.round(latitude * 10000) / 10000;

        if (regex.test(latitude)) {
            this.#latitude = latitude;
        }
        else {
            return false;
        }
    }
}