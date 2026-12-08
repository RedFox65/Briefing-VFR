<?php
    $data = 
    [
        "Vannes" => "LFRV ...",
        "Lannion" => "LFRO ...",
        "Brest" => "LFRB ..."
    ];


    function getContent($file) {

        $path = "./data/";
        $filename = $file;

        $file_content = file_get_contents($path . $filename);

        $decode_content = json_decode($file_content);

        return $decode_content;
    }


    function getData($type_donnees) {

        switch ($type_donnees) {
            case "METAR":
                $data = getContent("");
                break;
            case "TAF":
                $data = getContent("");
                break;
            case "TEMSI":
                $data = getContent("");
                break;
            case "WINTEM":
                $data = getContent("");
                break;
            case "AIP":
                $data = getContent("");
                break;
            case "SUP-AIP":
                $data = getContent("");
                break;
        }

        return $data;
    }
?>