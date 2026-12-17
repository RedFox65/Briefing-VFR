/*
####################
#                  #
#   DEPENDANCES    #
#                  #
####################
*/
import {initialiserCarte} from "./controllers/map.js";
import {initialisationBtnAndInfos} from "./controllers/app.js";


/*
####################
#                  #
#    PROGRAMME     #
#    PRINCIPAL     #
#                  #
####################
*/


await initialiserCarte();
initialisationBtnAndInfos();