import json
from pathlib import Path
import re


FILENAME = "infos_AD"
EXT_FILE = ".json"
PATH = "data/aerodromes/"


def loadFileOACI():
    global region_OACI

    with open("data/temporaires/liste_indicative.json", "r", encoding="utf-8") as AD_OACI_file:
        # Récupère tous les code OACI liés à leur régions sous forme de dictionnaire (région: [OACI])
        region_OACI = json.load(AD_OACI_file)


def loadFileInfosAD():
    global infos_AD

    with open("data/temporaires/liste_infos.json", "r", encoding="utf-8") as AD_data_file:
        # Récupère toutes les infos liées à un code OACI
        infos_AD = json.load(AD_data_file)


def loadAllFiles():

    loadFileOACI();
    loadFileInfosAD();



def getOACI(region: str):
    # Retourne les OACI de la region donnée
    return region_OACI[region]


def getInfosAD(code_OACI: str) -> list:
    # Retourne les infos de l'aérodrome
    return infos_AD[code_OACI]



def verifData(nom: str, OACI: str, frequence: str, long_piste: int, 
              altitude: int, longitude: float, latitude: float):
    
    valide = True

    longitude = round(longitude, 4)
    latitude = round(latitude, 4)

    if not re.fullmatch(r"[a-zA-ZÀ-ÿ\ \-']+", nom):
        valide = False
    if not re.fullmatch(r"LF[A-Z]{2}", OACI):
        valide = False
    if not re.fullmatch(r"1[0-9]{2}.[0-9]{3}", frequence):
        valide = False
    if not re.fullmatch(r"[1-9][0-9]{2,3}", str(long_piste)):
        valide = False
    if not re.fullmatch(r"[1-9]{1}[0-9]{1,3}", str(altitude)):
        valide = False
    if not re.fullmatch(r"[\-]?[0-9]{1,3}\.[0-9]{1,4}", str(longitude)):
        valide = False
    if not re.fullmatch(r"[\-]?[0-9]{1,3}\.[0-9]{1,4}", str(latitude)):
        valide = False

    return valide


def ajouterNewAD(nom: str, OACI: str, frequence: str, long_piste: int, 
                 altitude: int, longitude: float, latitude: float):

    full_file_path = Path(PATH) / f"{FILENAME}{EXT_FILE}"

    with open(full_file_path, "r", encoding="utf-8") as AD_file:
        all_AD = json.load(AD_file)

    if (verifData(nom, OACI, frequence, altitude, long_piste, longitude, latitude)):
        all_AD[OACI] = [nom, OACI, frequence, altitude, long_piste, longitude, latitude]
        print(all_AD)

    with open(f"{full_file_path}", "w", encoding="utf-8") as AD_file:
        json.dump(all_AD, AD_file, indent=4, ensure_ascii=False)


"""
# Permet d'ajouter plusieurs AD à partir des fichiers temporaires
def ajouterPlusieursAD():

    liste_OACI = getOACI("Bretagne (LFR)");

    for AD_name in liste_OACI:
        pass
"""


#loadAllFiles()
#ajouterNewAD("TEST", "LFTE", "118.205", 1200, 109, -1.1775, 47.4081)