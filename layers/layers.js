var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}'
            })
        });
var format_manhattancollisionsheatmap_1 = new ol.format.GeoJSON();
var features_manhattancollisionsheatmap_1 = format_manhattancollisionsheatmap_1.readFeatures(json_manhattancollisionsheatmap_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_manhattancollisionsheatmap_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_manhattancollisionsheatmap_1.addFeatures(features_manhattancollisionsheatmap_1);
var lyr_manhattancollisionsheatmap_1 = new ol.layer.Heatmap({
                declutter: false,
                source:jsonSource_manhattancollisionsheatmap_1, 
                radius: 4 * 2,
                gradient: ['#fff5f0', '#fee0d2', '#fcbba1', '#fc9272', '#fb6a4a', '#ef3b2c', '#cb181d', '#a50f15', '#67000d'],
                blur: 15,
                shadow: 250,
    weight: function(feature){
        var weightField = 'NUMBER OF CYCLIST INJURED';
        var featureWeight = feature.get(weightField);
        var maxWeight = 2;
        var calibratedWeight = featureWeight/maxWeight;
        return calibratedWeight;
    },
                title: 'manhattan collisions heatmap'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_manhattancollisionsheatmap_1.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_manhattancollisionsheatmap_1];
