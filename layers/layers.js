var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_mpzp_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapa.inspire-hub.pl/ows/gmina_lubien",
                              attributions: ' ',
                              params: {
                                "LAYERS": "mpzp",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'mpzp',
                            popuplayertitle: 'mpzp',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_mpzp_1, 1]);
var lyr_dod_info_pow_2 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapa.inspire-hub.pl/ows/gmina_lubien",
                              attributions: ' ',
                              params: {
                                "LAYERS": "dod_info_pow",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'dod_info_pow',
                            popuplayertitle: 'dod_info_pow',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_dod_info_pow_2, 1]);
var lyr_dod_info_pkt_3 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapa.inspire-hub.pl/ows/gmina_lubien",
                              attributions: ' ',
                              params: {
                                "LAYERS": "dod_info_pkt",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'dod_info_pkt',
                            popuplayertitle: 'dod_info_pkt',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_dod_info_pkt_3, 1]);
var lyr_dod_info_lin_4 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapa.inspire-hub.pl/ows/gmina_lubien",
                              attributions: ' ',
                              params: {
                                "LAYERS": "dod_info_lin",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'dod_info_lin',
                            popuplayertitle: 'dod_info_lin',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_dod_info_lin_4, 1]);
var lyr_studium_kierunki_5 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapa.inspire-hub.pl/ows/gmina_lubien",
                              attributions: ' ',
                              params: {
                                "LAYERS": "studium_kierunki",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'studium_kierunki',
                            popuplayertitle: 'studium_kierunki',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_studium_kierunki_5, 1]);
var lyr_studium_dod_info_pow_6 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapa.inspire-hub.pl/ows/gmina_lubien",
                              attributions: ' ',
                              params: {
                                "LAYERS": "studium_dod_info_pow",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'studium_dod_info_pow',
                            popuplayertitle: 'studium_dod_info_pow',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_studium_dod_info_pow_6, 1]);
var lyr_studium_dod_info_pkt_7 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapa.inspire-hub.pl/ows/gmina_lubien",
                              attributions: ' ',
                              params: {
                                "LAYERS": "studium_dod_info_pkt",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'studium_dod_info_pkt',
                            popuplayertitle: 'studium_dod_info_pkt',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_studium_dod_info_pkt_7, 1]);
var lyr_studium_dod_info_lin_8 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapa.inspire-hub.pl/ows/gmina_lubien",
                              attributions: ' ',
                              params: {
                                "LAYERS": "studium_dod_info_lin",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'studium_dod_info_lin',
                            popuplayertitle: 'studium_dod_info_lin',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_studium_dod_info_lin_8, 1]);
var format_Obreb_ewid_Lubien_9 = new ol.format.GeoJSON();
var features_Obreb_ewid_Lubien_9 = format_Obreb_ewid_Lubien_9.readFeatures(json_Obreb_ewid_Lubien_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Obreb_ewid_Lubien_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Obreb_ewid_Lubien_9.addFeatures(features_Obreb_ewid_Lubien_9);
var lyr_Obreb_ewid_Lubien_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Obreb_ewid_Lubien_9, 
                style: style_Obreb_ewid_Lubien_9,
                popuplayertitle: 'Obreb_ewid_Lubien',
                interactive: true,
                title: '<img src="styles/legend/Obreb_ewid_Lubien_9.png" /> Obreb_ewid_Lubien'
            });
var format_Obreb_ewid_SkomielnaBiala_10 = new ol.format.GeoJSON();
var features_Obreb_ewid_SkomielnaBiala_10 = format_Obreb_ewid_SkomielnaBiala_10.readFeatures(json_Obreb_ewid_SkomielnaBiala_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Obreb_ewid_SkomielnaBiala_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Obreb_ewid_SkomielnaBiala_10.addFeatures(features_Obreb_ewid_SkomielnaBiala_10);
var lyr_Obreb_ewid_SkomielnaBiala_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Obreb_ewid_SkomielnaBiala_10, 
                style: style_Obreb_ewid_SkomielnaBiala_10,
                popuplayertitle: 'Obreb_ewid_Skomielna Biala',
                interactive: true,
                title: '<img src="styles/legend/Obreb_ewid_SkomielnaBiala_10.png" /> Obreb_ewid_Skomielna Biala'
            });
var format_Obreb_ewid_Tenczyn_11 = new ol.format.GeoJSON();
var features_Obreb_ewid_Tenczyn_11 = format_Obreb_ewid_Tenczyn_11.readFeatures(json_Obreb_ewid_Tenczyn_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Obreb_ewid_Tenczyn_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Obreb_ewid_Tenczyn_11.addFeatures(features_Obreb_ewid_Tenczyn_11);
var lyr_Obreb_ewid_Tenczyn_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Obreb_ewid_Tenczyn_11, 
                style: style_Obreb_ewid_Tenczyn_11,
                popuplayertitle: 'Obreb_ewid_Tenczyn',
                interactive: true,
                title: '<img src="styles/legend/Obreb_ewid_Tenczyn_11.png" /> Obreb_ewid_Tenczyn'
            });
var format_Obreb_ewid_Krzeczow_12 = new ol.format.GeoJSON();
var features_Obreb_ewid_Krzeczow_12 = format_Obreb_ewid_Krzeczow_12.readFeatures(json_Obreb_ewid_Krzeczow_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Obreb_ewid_Krzeczow_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Obreb_ewid_Krzeczow_12.addFeatures(features_Obreb_ewid_Krzeczow_12);
var lyr_Obreb_ewid_Krzeczow_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Obreb_ewid_Krzeczow_12, 
                style: style_Obreb_ewid_Krzeczow_12,
                popuplayertitle: 'Obreb_ewid_Krzeczow',
                interactive: true,
                title: '<img src="styles/legend/Obreb_ewid_Krzeczow_12.png" /> Obreb_ewid_Krzeczow'
            });
var format_drogi_KD_MPZP_13 = new ol.format.GeoJSON();
var features_drogi_KD_MPZP_13 = format_drogi_KD_MPZP_13.readFeatures(json_drogi_KD_MPZP_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_drogi_KD_MPZP_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_drogi_KD_MPZP_13.addFeatures(features_drogi_KD_MPZP_13);
var lyr_drogi_KD_MPZP_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_drogi_KD_MPZP_13, 
                style: style_drogi_KD_MPZP_13,
                popuplayertitle: 'drogi_KD_MPZP',
                interactive: true,
                title: '<img src="styles/legend/drogi_KD_MPZP_13.png" /> drogi_KD_MPZP'
            });
var format_PokryciewnioskwzabudowmieszkaniowwMPZP_14 = new ol.format.GeoJSON();
var features_PokryciewnioskwzabudowmieszkaniowwMPZP_14 = format_PokryciewnioskwzabudowmieszkaniowwMPZP_14.readFeatures(json_PokryciewnioskwzabudowmieszkaniowwMPZP_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PokryciewnioskwzabudowmieszkaniowwMPZP_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PokryciewnioskwzabudowmieszkaniowwMPZP_14.addFeatures(features_PokryciewnioskwzabudowmieszkaniowwMPZP_14);
var lyr_PokryciewnioskwzabudowmieszkaniowwMPZP_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PokryciewnioskwzabudowmieszkaniowwMPZP_14, 
                style: style_PokryciewnioskwzabudowmieszkaniowwMPZP_14,
                popuplayertitle: 'Pokrycie wniosków zabudową mieszkaniową w MPZP',
                interactive: true,
    title: 'Pokrycie wniosków zabudową mieszkaniową w MPZP<br />\
    <img src="styles/legend/PokryciewnioskwzabudowmieszkaniowwMPZP_14_0.png" /> 0 - 10<br />\
    <img src="styles/legend/PokryciewnioskwzabudowmieszkaniowwMPZP_14_1.png" /> 10 - 20<br />\
    <img src="styles/legend/PokryciewnioskwzabudowmieszkaniowwMPZP_14_2.png" /> 20 - 30<br />\
    <img src="styles/legend/PokryciewnioskwzabudowmieszkaniowwMPZP_14_3.png" /> 30 - 40<br />\
    <img src="styles/legend/PokryciewnioskwzabudowmieszkaniowwMPZP_14_4.png" /> 40 - 50<br />\
    <img src="styles/legend/PokryciewnioskwzabudowmieszkaniowwMPZP_14_5.png" /> 50 - 60<br />\
    <img src="styles/legend/PokryciewnioskwzabudowmieszkaniowwMPZP_14_6.png" /> 60 - 70<br />\
    <img src="styles/legend/PokryciewnioskwzabudowmieszkaniowwMPZP_14_7.png" /> 70 - 80<br />\
    <img src="styles/legend/PokryciewnioskwzabudowmieszkaniowwMPZP_14_8.png" /> 80 - 90<br />' });
var format_90100_15 = new ol.format.GeoJSON();
var features_90100_15 = format_90100_15.readFeatures(json_90100_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_90100_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_90100_15.addFeatures(features_90100_15);
var lyr_90100_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_90100_15, 
                style: style_90100_15,
                popuplayertitle: '90-100',
                interactive: true,
                title: '<img src="styles/legend/90100_15.png" /> 90-100'
            });
var format_8090_16 = new ol.format.GeoJSON();
var features_8090_16 = format_8090_16.readFeatures(json_8090_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_8090_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_8090_16.addFeatures(features_8090_16);
var lyr_8090_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_8090_16, 
                style: style_8090_16,
                popuplayertitle: '80-90',
                interactive: true,
                title: '<img src="styles/legend/8090_16.png" /> 80-90'
            });
var format_7080_17 = new ol.format.GeoJSON();
var features_7080_17 = format_7080_17.readFeatures(json_7080_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_7080_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_7080_17.addFeatures(features_7080_17);
var lyr_7080_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_7080_17, 
                style: style_7080_17,
                popuplayertitle: '70-80',
                interactive: true,
                title: '<img src="styles/legend/7080_17.png" /> 70-80'
            });
var format_6070_18 = new ol.format.GeoJSON();
var features_6070_18 = format_6070_18.readFeatures(json_6070_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_6070_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_6070_18.addFeatures(features_6070_18);
var lyr_6070_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_6070_18, 
                style: style_6070_18,
                popuplayertitle: '60-70',
                interactive: true,
                title: '<img src="styles/legend/6070_18.png" /> 60-70'
            });
var format_5060_19 = new ol.format.GeoJSON();
var features_5060_19 = format_5060_19.readFeatures(json_5060_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_5060_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_5060_19.addFeatures(features_5060_19);
var lyr_5060_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_5060_19, 
                style: style_5060_19,
                popuplayertitle: '50-60',
                interactive: true,
                title: '<img src="styles/legend/5060_19.png" /> 50-60'
            });
var format_4050_20 = new ol.format.GeoJSON();
var features_4050_20 = format_4050_20.readFeatures(json_4050_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_4050_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4050_20.addFeatures(features_4050_20);
var lyr_4050_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_4050_20, 
                style: style_4050_20,
                popuplayertitle: '40-50',
                interactive: true,
                title: '<img src="styles/legend/4050_20.png" /> 40-50'
            });
var format_3040_21 = new ol.format.GeoJSON();
var features_3040_21 = format_3040_21.readFeatures(json_3040_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_3040_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_3040_21.addFeatures(features_3040_21);
var lyr_3040_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_3040_21, 
                style: style_3040_21,
                popuplayertitle: '30-40',
                interactive: true,
                title: '<img src="styles/legend/3040_21.png" /> 30-40'
            });
var format_2030_22 = new ol.format.GeoJSON();
var features_2030_22 = format_2030_22.readFeatures(json_2030_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2030_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2030_22.addFeatures(features_2030_22);
var lyr_2030_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2030_22, 
                style: style_2030_22,
                popuplayertitle: '20-30',
                interactive: true,
                title: '<img src="styles/legend/2030_22.png" /> 20-30'
            });
var format_1020_23 = new ol.format.GeoJSON();
var features_1020_23 = format_1020_23.readFeatures(json_1020_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1020_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1020_23.addFeatures(features_1020_23);
var lyr_1020_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1020_23, 
                style: style_1020_23,
                popuplayertitle: '10-20',
                interactive: true,
                title: '<img src="styles/legend/1020_23.png" /> 10-20'
            });
var format_010_24 = new ol.format.GeoJSON();
var features_010_24 = format_010_24.readFeatures(json_010_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_010_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_010_24.addFeatures(features_010_24);
var lyr_010_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_010_24, 
                style: style_010_24,
                popuplayertitle: '0-10',
                interactive: true,
                title: '<img src="styles/legend/010_24.png" /> 0-10'
            });
var format_Granicagminy_25 = new ol.format.GeoJSON();
var features_Granicagminy_25 = format_Granicagminy_25.readFeatures(json_Granicagminy_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Granicagminy_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Granicagminy_25.addFeatures(features_Granicagminy_25);
var lyr_Granicagminy_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Granicagminy_25, 
                style: style_Granicagminy_25,
                popuplayertitle: 'Granica gminy',
                interactive: false,
                title: '<img src="styles/legend/Granicagminy_25.png" /> Granica gminy'
            });
var group_PokryciewnioskwzabudowmieszkaniowwSUiKZP = new ol.layer.Group({
                                layers: [lyr_90100_15,lyr_8090_16,lyr_7080_17,lyr_6070_18,lyr_5060_19,lyr_4050_20,lyr_3040_21,lyr_2030_22,lyr_1020_23,lyr_010_24,],
                                fold: 'close',
                                title: 'Pokrycie wniosków zabudową mieszkaniową w SUiKZP'});
var group_Granicedziaek = new ol.layer.Group({
                                layers: [lyr_Obreb_ewid_Lubien_9,lyr_Obreb_ewid_SkomielnaBiala_10,lyr_Obreb_ewid_Tenczyn_11,lyr_Obreb_ewid_Krzeczow_12,],
                                fold: 'close',
                                title: 'Granice działek'});
var group_SUiKZP = new ol.layer.Group({
                                layers: [lyr_studium_kierunki_5,lyr_studium_dod_info_pow_6,lyr_studium_dod_info_pkt_7,lyr_studium_dod_info_lin_8,],
                                fold: 'close',
                                title: 'SUiKZP'});
var group_MPZP = new ol.layer.Group({
                                layers: [lyr_mpzp_1,lyr_dod_info_pow_2,lyr_dod_info_pkt_3,lyr_dod_info_lin_4,],
                                fold: 'close',
                                title: 'MPZP'});

lyr_OSMStandard_0.setVisible(true);lyr_mpzp_1.setVisible(true);lyr_dod_info_pow_2.setVisible(true);lyr_dod_info_pkt_3.setVisible(true);lyr_dod_info_lin_4.setVisible(true);lyr_studium_kierunki_5.setVisible(true);lyr_studium_dod_info_pow_6.setVisible(true);lyr_studium_dod_info_pkt_7.setVisible(true);lyr_studium_dod_info_lin_8.setVisible(true);lyr_Obreb_ewid_Lubien_9.setVisible(true);lyr_Obreb_ewid_SkomielnaBiala_10.setVisible(true);lyr_Obreb_ewid_Tenczyn_11.setVisible(true);lyr_Obreb_ewid_Krzeczow_12.setVisible(true);lyr_drogi_KD_MPZP_13.setVisible(true);lyr_PokryciewnioskwzabudowmieszkaniowwMPZP_14.setVisible(true);lyr_90100_15.setVisible(true);lyr_8090_16.setVisible(true);lyr_7080_17.setVisible(true);lyr_6070_18.setVisible(true);lyr_5060_19.setVisible(true);lyr_4050_20.setVisible(true);lyr_3040_21.setVisible(true);lyr_2030_22.setVisible(true);lyr_1020_23.setVisible(true);lyr_010_24.setVisible(true);lyr_Granicagminy_25.setVisible(true);
var layersList = [lyr_OSMStandard_0,group_MPZP,group_SUiKZP,group_Granicedziaek,lyr_drogi_KD_MPZP_13,lyr_PokryciewnioskwzabudowmieszkaniowwMPZP_14,group_PokryciewnioskwzabudowmieszkaniowwSUiKZP,lyr_Granicagminy_25];
lyr_Obreb_ewid_Lubien_9.set('fieldAliases', {'fid': 'fid', 'idDzialki': 'idDzialki', });
lyr_Obreb_ewid_SkomielnaBiala_10.set('fieldAliases', {'fid': 'fid', 'idDzialki': 'idDzialki', 'Obreb_ewid': 'Obreb_ewid', });
lyr_Obreb_ewid_Tenczyn_11.set('fieldAliases', {'fid': 'fid', 'idDzialki': 'idDzialki', });
lyr_Obreb_ewid_Krzeczow_12.set('fieldAliases', {'fid': 'fid', 'idDzialki': 'idDzialki', 'Obreb_ewid': 'Obreb_ewid', });
lyr_drogi_KD_MPZP_13.set('fieldAliases', {'ID': 'ID', 'OPIS': 'OPIS', 'SYMBOL': 'SYMBOL', 'UCHWALA': 'UCHWALA', 'WYPIS': 'WYPIS', 'POW_METR_2': 'POW_METR_2', 'RASTER': 'RASTER', 'WAZNE_OD': 'WAZNE_OD', 'WAZNE_DO': 'WAZNE_DO', 'KOLOR': 'KOLOR', });
lyr_PokryciewnioskwzabudowmieszkaniowwMPZP_14.set('fieldAliases', {'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'kategoria': 'kategoria', 'MPZP_przez': 'MPZP_przez', 'MPZP_prz_1': 'MPZP_prz_1', 'Nakladanie': 'Nakladanie', });
lyr_90100_15.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_8090_16.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_7080_17.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_6070_18.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_5060_19.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_4050_20.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_3040_21.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_2030_22.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_1020_23.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_010_24.set('fieldAliases', {'fid': 'fid', 'Lp': 'Lp', 'Wnioskowan': 'Wnioskowan', 'idDzialki': 'idDzialki', 'Procent powierzchni w MPZP': 'Procent powierzchni w MPZP', 'Procent powierzchni w Studium': 'Procent powierzchni w Studium', 'Odległość od sieci dróg': 'Odległość od sieci dróg', });
lyr_Granicagminy_25.set('fieldAliases', {'Nazwa': 'Nazwa', 'TERYT': 'TERYT', });
lyr_Obreb_ewid_Lubien_9.set('fieldImages', {'fid': 'TextEdit', 'idDzialki': 'TextEdit', });
lyr_Obreb_ewid_SkomielnaBiala_10.set('fieldImages', {'fid': 'TextEdit', 'idDzialki': 'TextEdit', 'Obreb_ewid': 'TextEdit', });
lyr_Obreb_ewid_Tenczyn_11.set('fieldImages', {'fid': 'TextEdit', 'idDzialki': 'TextEdit', });
lyr_Obreb_ewid_Krzeczow_12.set('fieldImages', {'fid': 'TextEdit', 'idDzialki': 'TextEdit', 'Obreb_ewid': 'TextEdit', });
lyr_drogi_KD_MPZP_13.set('fieldImages', {'ID': 'TextEdit', 'OPIS': 'TextEdit', 'SYMBOL': 'TextEdit', 'UCHWALA': 'TextEdit', 'WYPIS': 'TextEdit', 'POW_METR_2': 'TextEdit', 'RASTER': 'TextEdit', 'WAZNE_OD': 'TextEdit', 'WAZNE_DO': 'TextEdit', 'KOLOR': 'TextEdit', });
lyr_PokryciewnioskwzabudowmieszkaniowwMPZP_14.set('fieldImages', {'Lp': 'TextEdit', 'Wnioskowan': 'TextEdit', 'kategoria': 'TextEdit', 'MPZP_przez': 'TextEdit', 'MPZP_prz_1': 'TextEdit', 'Nakladanie': 'TextEdit', });
lyr_90100_15.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_8090_16.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_7080_17.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_6070_18.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_5060_19.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_4050_20.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_3040_21.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_2030_22.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_1020_23.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_010_24.set('fieldImages', {'fid': '', 'Lp': '', 'Wnioskowan': '', 'idDzialki': '', 'Procent powierzchni w MPZP': '', 'Procent powierzchni w Studium': '', 'Odległość od sieci dróg': '', });
lyr_Granicagminy_25.set('fieldImages', {'Nazwa': 'TextEdit', 'TERYT': 'TextEdit', });
lyr_Obreb_ewid_Lubien_9.set('fieldLabels', {'fid': 'no label', 'idDzialki': 'hidden field', });
lyr_Obreb_ewid_SkomielnaBiala_10.set('fieldLabels', {'fid': 'hidden field', 'idDzialki': 'no label', 'Obreb_ewid': 'hidden field', });
lyr_Obreb_ewid_Tenczyn_11.set('fieldLabels', {'fid': 'hidden field', 'idDzialki': 'no label', });
lyr_Obreb_ewid_Krzeczow_12.set('fieldLabels', {'fid': 'hidden field', 'idDzialki': 'no label', 'Obreb_ewid': 'hidden field', });
lyr_drogi_KD_MPZP_13.set('fieldLabels', {'ID': 'hidden field', 'OPIS': 'inline label - always visible', 'SYMBOL': 'inline label - always visible', 'UCHWALA': 'inline label - always visible', 'WYPIS': 'hidden field', 'POW_METR_2': 'hidden field', 'RASTER': 'hidden field', 'WAZNE_OD': 'hidden field', 'WAZNE_DO': 'hidden field', 'KOLOR': 'hidden field', });
lyr_PokryciewnioskwzabudowmieszkaniowwMPZP_14.set('fieldLabels', {'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'kategoria': 'hidden field', 'MPZP_przez': 'hidden field', 'MPZP_prz_1': 'hidden field', 'Nakladanie': 'inline label - always visible', });
lyr_90100_15.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_8090_16.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_7080_17.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_6070_18.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_5060_19.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_4050_20.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_3040_21.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_2030_22.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_1020_23.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_010_24.set('fieldLabels', {'fid': 'hidden field', 'Lp': 'inline label - always visible', 'Wnioskowan': 'no label', 'idDzialki': 'hidden field', 'Procent powierzchni w MPZP': 'inline label - always visible', 'Procent powierzchni w Studium': 'inline label - always visible', 'Odległość od sieci dróg': 'inline label - always visible', });
lyr_Granicagminy_25.set('fieldLabels', {'Nazwa': 'hidden field', 'TERYT': 'hidden field', });
lyr_Granicagminy_25.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});