var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_KOPERASI_1 = new ol.format.GeoJSON();
var features_KOPERASI_1 = format_KOPERASI_1.readFeatures(json_KOPERASI_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KOPERASI_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KOPERASI_1.addFeatures(features_KOPERASI_1);
var lyr_KOPERASI_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KOPERASI_1, 
                style: style_KOPERASI_1,
                popuplayertitle: 'KOPERASI',
                interactive: true,
                title: '<img src="styles/legend/KOPERASI_1.png" /> KOPERASI'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_KOPERASI_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_KOPERASI_1];
lyr_KOPERASI_1.set('fieldAliases', {'id': 'id', 'Nama_Gerai': 'Nama_Gerai', 'Kelurahan': 'Kelurahan', 'Kecamatan': 'Kecamatan', 'Lan': 'Lan', 'Long': 'Long', 'Status': 'Status', 'Persentase': 'Persentase', 'Nama_Ketua': 'Nama_Ketua', });
lyr_KOPERASI_1.set('fieldImages', {'id': 'TextEdit', 'Nama_Gerai': 'TextEdit', 'Kelurahan': 'TextEdit', 'Kecamatan': 'TextEdit', 'Lan': 'TextEdit', 'Long': 'TextEdit', 'Status': 'TextEdit', 'Persentase': 'TextEdit', 'Nama_Ketua': 'TextEdit', });
lyr_KOPERASI_1.set('fieldLabels', {'id': 'no label', 'Nama_Gerai': 'no label', 'Kelurahan': 'no label', 'Kecamatan': 'no label', 'Lan': 'no label', 'Long': 'no label', 'Status': 'no label', 'Persentase': 'no label', 'Nama_Ketua': 'no label', });
lyr_KOPERASI_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});