var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_jkt_kel_kemendes_1 = new ol.format.GeoJSON();
var features_jkt_kel_kemendes_1 = format_jkt_kel_kemendes_1.readFeatures(json_jkt_kel_kemendes_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jkt_kel_kemendes_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jkt_kel_kemendes_1.addFeatures(features_jkt_kel_kemendes_1);
var lyr_jkt_kel_kemendes_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jkt_kel_kemendes_1, 
                style: style_jkt_kel_kemendes_1,
                popuplayertitle: 'jkt_kel_kemendes',
                interactive: true,
                title: '<img src="styles/legend/jkt_kel_kemendes_1.png" /> jkt_kel_kemendes'
            });
var format_RuteTransjakartaLineTahunBeroperasi_2 = new ol.format.GeoJSON();
var features_RuteTransjakartaLineTahunBeroperasi_2 = format_RuteTransjakartaLineTahunBeroperasi_2.readFeatures(json_RuteTransjakartaLineTahunBeroperasi_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RuteTransjakartaLineTahunBeroperasi_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RuteTransjakartaLineTahunBeroperasi_2.addFeatures(features_RuteTransjakartaLineTahunBeroperasi_2);
var lyr_RuteTransjakartaLineTahunBeroperasi_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RuteTransjakartaLineTahunBeroperasi_2, 
                style: style_RuteTransjakartaLineTahunBeroperasi_2,
                popuplayertitle: 'Rute Transjakarta Line - Tahun Beroperasi',
                interactive: true,
    title: 'Rute Transjakarta Line - Tahun Beroperasi<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_0.png" /> 2004<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_1.png" /> 2006<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_2.png" /> 2007<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_3.png" /> 2009<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_4.png" /> 2010<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_5.png" /> 2011<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_6.png" /> 2013<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_7.png" /> 2014<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_8.png" /> 2015<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_9.png" /> 2016<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_10.png" /> 2017<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_11.png" /> 2018<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_12.png" /> 2019<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_13.png" /> 2020<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_14.png" /> 2021<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_15.png" /> 2022<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_16.png" /> 2025<br />\
    <img src="styles/legend/RuteTransjakartaLineTahunBeroperasi_2_17.png" /> <br />' });

lyr_ESRIGraylight_0.setVisible(true);lyr_jkt_kel_kemendes_1.setVisible(true);lyr_RuteTransjakartaLineTahunBeroperasi_2.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_jkt_kel_kemendes_1,lyr_RuteTransjakartaLineTahunBeroperasi_2];
lyr_jkt_kel_kemendes_1.set('fieldAliases', {});
lyr_RuteTransjakartaLineTahunBeroperasi_2.set('fieldAliases', {'objectid': 'objectid', 'route_code': 'route_code', 'route_name': 'route_name', 'route_type': 'route_type', 'km_gis': 'km_gis', 'No.': 'No.', 'Rute': 'Rute', 'Tanggal Op': 'Tanggal Op', 'tahun': 'tahun', });
lyr_jkt_kel_kemendes_1.set('fieldImages', {});
lyr_RuteTransjakartaLineTahunBeroperasi_2.set('fieldImages', {'objectid': 'Range', 'route_code': 'TextEdit', 'route_name': 'TextEdit', 'route_type': 'TextEdit', 'km_gis': 'TextEdit', 'No.': 'TextEdit', 'Rute': 'TextEdit', 'Tanggal Op': 'TextEdit', 'tahun': 'TextEdit', });
lyr_jkt_kel_kemendes_1.set('fieldLabels', {});
lyr_RuteTransjakartaLineTahunBeroperasi_2.set('fieldLabels', {'objectid': 'no label', 'route_code': 'no label', 'route_name': 'no label', 'route_type': 'no label', 'km_gis': 'no label', 'No.': 'no label', 'Rute': 'no label', 'Tanggal Op': 'no label', 'tahun': 'no label', });
lyr_RuteTransjakartaLineTahunBeroperasi_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});