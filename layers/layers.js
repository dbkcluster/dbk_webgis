var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_HereWegoSatellite_1 = new ol.layer.Tile({
            'title': 'Here Wego Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://developer.here.com/documentation/map-tile/dev_guide/topics/resource-copyright.html">Map tiles by Here Wego</a>',
                url: 'https://2.aerial.maps.ls.hereapi.com/maptile/2.1/maptile/newest/satellite.day/{z}/{x}/{y}/256/png8?app_id=eAdkWGYRoc4RfxVo0Z4B&app_code=TrLJuXVK62IQk0vuXFzaig&lg=eng'
            })
        });

        var lyr_ESRITopo_2 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRISatellite_3 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

    var projection_drone_dbk_segment_a_4 = ol.proj.get('EPSG:3857');
    var projectionExtent_drone_dbk_segment_a_4 = projection_drone_dbk_segment_a_4.getExtent();
    var size_drone_dbk_segment_a_4 = ol.extent.getWidth(projectionExtent_drone_dbk_segment_a_4) / 256;
    var resolutions_drone_dbk_segment_a_4 = new Array(14);
    var matrixIds_drone_dbk_segment_a_4 = new Array(14);
    for (var z = 0; z < 14; ++z) {
        // generate resolutions and matrixIds arrays for this WMTS
        resolutions_drone_dbk_segment_a_4[z] = size_drone_dbk_segment_a_4 / Math.pow(2, z);
        matrixIds_drone_dbk_segment_a_4[z] = z;
    }
    var lyr_drone_dbk_segment_a_4 = new ol.layer.Tile({
                            source: new ol.source.WMTS(({
                                url: "https://api.ellipsis-drive.com/v3/ogc/wmts/035b2b91-9fd5-47db-88fb-1f69cd40a432?request=getCapabilities&token=epat_OOG6CBQJieT5I2Q0F83WLdoSMI0d8FJk9Ih9nV5BCsdzxfcc0Xpubcowj7QorAW2",
                                attributions: ' ',
                                "layer": "2d9b5f4c-6351-4290-b78b-504ab3d8839a_54be7957-ec06-44e8-9d9d-49dd5359f488",
                                "TILED": "true",
             matrixSet: 'EPSG:3857',
             format: 'image/png',
              projection: projection_drone_dbk_segment_a_4,
              tileGrid: new ol.tilegrid.WMTS({
                origin: ol.extent.getTopLeft(projectionExtent_drone_dbk_segment_a_4),
                resolutions: resolutions_drone_dbk_segment_a_4,
                matrixIds: matrixIds_drone_dbk_segment_a_4
              }),
              style: 'default',
              wrapX: true,
                                "VERSION": "1.0.0",
                            })),
                            title: 'drone_dbk_segment_a',
                            opacity: 1.0,
                            
                            
                          });
var format_HPH_AREA_DBKBI_CLUSTER_5 = new ol.format.GeoJSON();
var features_HPH_AREA_DBKBI_CLUSTER_5 = format_HPH_AREA_DBKBI_CLUSTER_5.readFeatures(json_HPH_AREA_DBKBI_CLUSTER_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HPH_AREA_DBKBI_CLUSTER_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HPH_AREA_DBKBI_CLUSTER_5.addFeatures(features_HPH_AREA_DBKBI_CLUSTER_5);
var lyr_HPH_AREA_DBKBI_CLUSTER_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HPH_AREA_DBKBI_CLUSTER_5, 
                style: style_HPH_AREA_DBKBI_CLUSTER_5,
                popuplayertitle: 'HPH_AREA_DBK-BI_CLUSTER',
                interactive: true,
                title: '<img src="styles/legend/HPH_AREA_DBKBI_CLUSTER_5.png" /> HPH_AREA_DBK-BI_CLUSTER'
            });
var format_WIUP_6 = new ol.format.GeoJSON();
var features_WIUP_6 = format_WIUP_6.readFeatures(json_WIUP_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WIUP_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WIUP_6.addFeatures(features_WIUP_6);
var lyr_WIUP_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WIUP_6, 
                style: style_WIUP_6,
                popuplayertitle: 'WIUP',
                interactive: true,
                title: '<img src="styles/legend/WIUP_6.png" /> WIUP'
            });
var format_IUP_OP_BI_7 = new ol.format.GeoJSON();
var features_IUP_OP_BI_7 = format_IUP_OP_BI_7.readFeatures(json_IUP_OP_BI_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IUP_OP_BI_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IUP_OP_BI_7.addFeatures(features_IUP_OP_BI_7);
var lyr_IUP_OP_BI_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IUP_OP_BI_7, 
                style: style_IUP_OP_BI_7,
                popuplayertitle: 'IUP_OP_BI',
                interactive: true,
                title: '<img src="styles/legend/IUP_OP_BI_7.png" /> IUP_OP_BI'
            });
var format_IUP_OP_DBK_8 = new ol.format.GeoJSON();
var features_IUP_OP_DBK_8 = format_IUP_OP_DBK_8.readFeatures(json_IUP_OP_DBK_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IUP_OP_DBK_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IUP_OP_DBK_8.addFeatures(features_IUP_OP_DBK_8);
var lyr_IUP_OP_DBK_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IUP_OP_DBK_8, 
                style: style_IUP_OP_DBK_8,
                popuplayertitle: 'IUP_OP_DBK',
                interactive: true,
                title: '<img src="styles/legend/IUP_OP_DBK_8.png" /> IUP_OP_DBK'
            });
var format_PPKH_COKAL_AREA_9 = new ol.format.GeoJSON();
var features_PPKH_COKAL_AREA_9 = format_PPKH_COKAL_AREA_9.readFeatures(json_PPKH_COKAL_AREA_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PPKH_COKAL_AREA_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PPKH_COKAL_AREA_9.addFeatures(features_PPKH_COKAL_AREA_9);
var lyr_PPKH_COKAL_AREA_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PPKH_COKAL_AREA_9, 
                style: style_PPKH_COKAL_AREA_9,
                popuplayertitle: 'PPKH_COKAL_AREA',
                interactive: false,
    title: 'PPKH_COKAL_AREA<br />\
    <img src="styles/legend/PPKH_COKAL_AREA_9_0.png" /> Disposal<br />\
    <img src="styles/legend/PPKH_COKAL_AREA_9_1.png" /> Jetty<br />\
    <img src="styles/legend/PPKH_COKAL_AREA_9_2.png" /> PIT<br />\
    <img src="styles/legend/PPKH_COKAL_AREA_9_3.png" /> Sarana Infrastruktur<br />' });
var format_PPKH_COKAL_POLYLINE_10 = new ol.format.GeoJSON();
var features_PPKH_COKAL_POLYLINE_10 = format_PPKH_COKAL_POLYLINE_10.readFeatures(json_PPKH_COKAL_POLYLINE_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PPKH_COKAL_POLYLINE_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PPKH_COKAL_POLYLINE_10.addFeatures(features_PPKH_COKAL_POLYLINE_10);
var lyr_PPKH_COKAL_POLYLINE_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PPKH_COKAL_POLYLINE_10, 
                style: style_PPKH_COKAL_POLYLINE_10,
                popuplayertitle: 'PPKH_COKAL_POLYLINE',
                interactive: false,
                title: '<img src="styles/legend/PPKH_COKAL_POLYLINE_10.png" /> PPKH_COKAL_POLYLINE'
            });
var format_JETTY_DBK_BI_CLUSTER_11 = new ol.format.GeoJSON();
var features_JETTY_DBK_BI_CLUSTER_11 = format_JETTY_DBK_BI_CLUSTER_11.readFeatures(json_JETTY_DBK_BI_CLUSTER_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JETTY_DBK_BI_CLUSTER_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JETTY_DBK_BI_CLUSTER_11.addFeatures(features_JETTY_DBK_BI_CLUSTER_11);
var lyr_JETTY_DBK_BI_CLUSTER_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JETTY_DBK_BI_CLUSTER_11, 
                style: style_JETTY_DBK_BI_CLUSTER_11,
                popuplayertitle: 'JETTY_DBK_BI_CLUSTER',
                interactive: true,
                title: '<img src="styles/legend/JETTY_DBK_BI_CLUSTER_11.png" /> JETTY_DBK_BI_CLUSTER'
            });
var format_Koridor_Jalan_IPPKH_BI_12 = new ol.format.GeoJSON();
var features_Koridor_Jalan_IPPKH_BI_12 = format_Koridor_Jalan_IPPKH_BI_12.readFeatures(json_Koridor_Jalan_IPPKH_BI_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Koridor_Jalan_IPPKH_BI_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Koridor_Jalan_IPPKH_BI_12.addFeatures(features_Koridor_Jalan_IPPKH_BI_12);
var lyr_Koridor_Jalan_IPPKH_BI_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Koridor_Jalan_IPPKH_BI_12, 
                style: style_Koridor_Jalan_IPPKH_BI_12,
                popuplayertitle: 'Koridor_Jalan_IPPKH_BI',
                interactive: true,
                title: '<img src="styles/legend/Koridor_Jalan_IPPKH_BI_12.png" /> Koridor_Jalan_IPPKH_BI'
            });
var format_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13 = new ol.format.GeoJSON();
var features_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13 = format_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13.readFeatures(json_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13.addFeatures(features_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13);
var lyr_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13, 
                style: style_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13,
                popuplayertitle: 'Koridor_Jalan_FINAL_9-4-2012_rev_18_10_2012',
                interactive: false,
                title: '<img src="styles/legend/Koridor_Jalan_FINAL_942012_rev_18_10_2012_13.png" /> Koridor_Jalan_FINAL_9-4-2012_rev_18_10_2012'
            });
var format_SaranaPrasaranaIPPKHDBKPolygon_14 = new ol.format.GeoJSON();
var features_SaranaPrasaranaIPPKHDBKPolygon_14 = format_SaranaPrasaranaIPPKHDBKPolygon_14.readFeatures(json_SaranaPrasaranaIPPKHDBKPolygon_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaranaPrasaranaIPPKHDBKPolygon_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaranaPrasaranaIPPKHDBKPolygon_14.addFeatures(features_SaranaPrasaranaIPPKHDBKPolygon_14);
var lyr_SaranaPrasaranaIPPKHDBKPolygon_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaranaPrasaranaIPPKHDBKPolygon_14, 
                style: style_SaranaPrasaranaIPPKHDBKPolygon_14,
                popuplayertitle: 'Sarana Prasarana IPPKH DBK Polygon',
                interactive: true,
                title: '<img src="styles/legend/SaranaPrasaranaIPPKHDBKPolygon_14.png" /> Sarana Prasarana IPPKH DBK Polygon'
            });
var format_IPPKH_PIT_BI_15 = new ol.format.GeoJSON();
var features_IPPKH_PIT_BI_15 = format_IPPKH_PIT_BI_15.readFeatures(json_IPPKH_PIT_BI_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IPPKH_PIT_BI_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IPPKH_PIT_BI_15.addFeatures(features_IPPKH_PIT_BI_15);
var lyr_IPPKH_PIT_BI_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IPPKH_PIT_BI_15, 
                style: style_IPPKH_PIT_BI_15,
                popuplayertitle: 'IPPKH_PIT_BI',
                interactive: false,
                title: '<img src="styles/legend/IPPKH_PIT_BI_15.png" /> IPPKH_PIT_BI'
            });
var format_IPPKH_PIT_DBK_16 = new ol.format.GeoJSON();
var features_IPPKH_PIT_DBK_16 = format_IPPKH_PIT_DBK_16.readFeatures(json_IPPKH_PIT_DBK_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IPPKH_PIT_DBK_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IPPKH_PIT_DBK_16.addFeatures(features_IPPKH_PIT_DBK_16);
var lyr_IPPKH_PIT_DBK_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IPPKH_PIT_DBK_16, 
                style: style_IPPKH_PIT_DBK_16,
                popuplayertitle: 'IPPKH_PIT_DBK',
                interactive: false,
                title: '<img src="styles/legend/IPPKH_PIT_DBK_16.png" /> IPPKH_PIT_DBK'
            });
var format_Lahan_Trase_Jalan_Muara_Laung_17 = new ol.format.GeoJSON();
var features_Lahan_Trase_Jalan_Muara_Laung_17 = format_Lahan_Trase_Jalan_Muara_Laung_17.readFeatures(json_Lahan_Trase_Jalan_Muara_Laung_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lahan_Trase_Jalan_Muara_Laung_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lahan_Trase_Jalan_Muara_Laung_17.addFeatures(features_Lahan_Trase_Jalan_Muara_Laung_17);
var lyr_Lahan_Trase_Jalan_Muara_Laung_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lahan_Trase_Jalan_Muara_Laung_17, 
                style: style_Lahan_Trase_Jalan_Muara_Laung_17,
                popuplayertitle: 'Lahan_Trase_Jalan_Muara_Laung',
                interactive: true,
    title: 'Lahan_Trase_Jalan_Muara_Laung<br />\
    <img src="styles/legend/Lahan_Trase_Jalan_Muara_Laung_17_0.png" /> Belum Bebas<br />\
    <img src="styles/legend/Lahan_Trase_Jalan_Muara_Laung_17_1.png" /> Sudah Bebas<br />' });
var format_Lahan_Trase_Jalan_Ampar_18 = new ol.format.GeoJSON();
var features_Lahan_Trase_Jalan_Ampar_18 = format_Lahan_Trase_Jalan_Ampar_18.readFeatures(json_Lahan_Trase_Jalan_Ampar_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lahan_Trase_Jalan_Ampar_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lahan_Trase_Jalan_Ampar_18.addFeatures(features_Lahan_Trase_Jalan_Ampar_18);
var lyr_Lahan_Trase_Jalan_Ampar_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lahan_Trase_Jalan_Ampar_18, 
                style: style_Lahan_Trase_Jalan_Ampar_18,
                popuplayertitle: 'Lahan_Trase_Jalan_Ampar',
                interactive: true,
    title: 'Lahan_Trase_Jalan_Ampar<br />\
    <img src="styles/legend/Lahan_Trase_Jalan_Ampar_18_0.png" /> Belum Bebas<br />\
    <img src="styles/legend/Lahan_Trase_Jalan_Ampar_18_1.png" /> Sudah Bebas<br />' });
var format_LA_DBK_2025_Updated_20250917_19 = new ol.format.GeoJSON();
var features_LA_DBK_2025_Updated_20250917_19 = format_LA_DBK_2025_Updated_20250917_19.readFeatures(json_LA_DBK_2025_Updated_20250917_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LA_DBK_2025_Updated_20250917_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LA_DBK_2025_Updated_20250917_19.addFeatures(features_LA_DBK_2025_Updated_20250917_19);
var lyr_LA_DBK_2025_Updated_20250917_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LA_DBK_2025_Updated_20250917_19, 
                style: style_LA_DBK_2025_Updated_20250917_19,
                popuplayertitle: 'LA_DBK_2025_Updated_20250917',
                interactive: false,
                title: '<img src="styles/legend/LA_DBK_2025_Updated_20250917_19.png" /> LA_DBK_2025_Updated_20250917'
            });
var format_Borrow_Area_Permit_EPC_20 = new ol.format.GeoJSON();
var features_Borrow_Area_Permit_EPC_20 = format_Borrow_Area_Permit_EPC_20.readFeatures(json_Borrow_Area_Permit_EPC_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Borrow_Area_Permit_EPC_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Borrow_Area_Permit_EPC_20.addFeatures(features_Borrow_Area_Permit_EPC_20);
var lyr_Borrow_Area_Permit_EPC_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Borrow_Area_Permit_EPC_20, 
                style: style_Borrow_Area_Permit_EPC_20,
                popuplayertitle: 'Borrow_Area_Permit_EPC',
                interactive: false,
                title: '<img src="styles/legend/Borrow_Area_Permit_EPC_20.png" /> Borrow_Area_Permit_EPC'
            });
var format_202509_plan_la_jettydbk_jettycokal_21 = new ol.format.GeoJSON();
var features_202509_plan_la_jettydbk_jettycokal_21 = format_202509_plan_la_jettydbk_jettycokal_21.readFeatures(json_202509_plan_la_jettydbk_jettycokal_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_202509_plan_la_jettydbk_jettycokal_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_202509_plan_la_jettydbk_jettycokal_21.addFeatures(features_202509_plan_la_jettydbk_jettycokal_21);
var lyr_202509_plan_la_jettydbk_jettycokal_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_202509_plan_la_jettydbk_jettycokal_21, 
                style: style_202509_plan_la_jettydbk_jettycokal_21,
                popuplayertitle: '202509_plan_la_jettydbk_jettycokal',
                interactive: false,
                title: '<img src="styles/legend/202509_plan_la_jettydbk_jettycokal_21.png" /> 202509_plan_la_jettydbk_jettycokal'
            });
var format_KORIDOR_KDP_22 = new ol.format.GeoJSON();
var features_KORIDOR_KDP_22 = format_KORIDOR_KDP_22.readFeatures(json_KORIDOR_KDP_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KORIDOR_KDP_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KORIDOR_KDP_22.addFeatures(features_KORIDOR_KDP_22);
var lyr_KORIDOR_KDP_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KORIDOR_KDP_22, 
                style: style_KORIDOR_KDP_22,
                popuplayertitle: 'KORIDOR_KDP',
                interactive: false,
                title: '<img src="styles/legend/KORIDOR_KDP_22.png" /> KORIDOR_KDP'
            });
var format_KoridordanMainroadKDP_23 = new ol.format.GeoJSON();
var features_KoridordanMainroadKDP_23 = format_KoridordanMainroadKDP_23.readFeatures(json_KoridordanMainroadKDP_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KoridordanMainroadKDP_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KoridordanMainroadKDP_23.addFeatures(features_KoridordanMainroadKDP_23);
var lyr_KoridordanMainroadKDP_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KoridordanMainroadKDP_23, 
                style: style_KoridordanMainroadKDP_23,
                popuplayertitle: 'Koridor dan Mainroad KDP',
                interactive: true,
                title: '<img src="styles/legend/KoridordanMainroadKDP_23.png" /> Koridor dan Mainroad KDP'
            });
var format_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24 = new ol.format.GeoJSON();
var features_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24 = format_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24.readFeatures(json_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24.addFeatures(features_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24);
var lyr_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24, 
                style: style_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24,
                popuplayertitle: 'STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER',
                interactive: true,
    title: 'STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER<br />\
    <img src="styles/legend/STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24_0.png" /> Segment A DBK<br />\
    <img src="styles/legend/STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24_1.png" /> Segment B<br />\
    <img src="styles/legend/STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24_2.png" /> Segment C DBK<br />' });
var format_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25 = new ol.format.GeoJSON();
var features_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25 = format_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25.readFeatures(json_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25.addFeatures(features_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25);
var lyr_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25, 
                style: style_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25,
                popuplayertitle: 'RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF',
                interactive: true,
                title: '<img src="styles/legend/RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25.png" /> RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF'
            });
var format_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26 = new ol.format.GeoJSON();
var features_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26 = format_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26.readFeatures(json_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26.addFeatures(features_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26);
var lyr_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26, 
                style: style_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26,
                popuplayertitle: 'TRACK_SURVEY_ROAD_DBK_BI_CLUSTER',
                interactive: true,
                title: '<img src="styles/legend/TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26.png" /> TRACK_SURVEY_ROAD_DBK_BI_CLUSTER'
            });
var format_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27 = new ol.format.GeoJSON();
var features_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27 = format_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27.readFeatures(json_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27.addFeatures(features_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27);
var lyr_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27, 
                style: style_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27,
                popuplayertitle: 'TRACK_HAULING_ROAD_DBK_BI_CLUSTER',
                interactive: true,
    title: 'TRACK_HAULING_ROAD_DBK_BI_CLUSTER<br />\
    <img src="styles/legend/TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27_0.png" /> Jalan Hauling PT. BP<br />\
    <img src="styles/legend/TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27_1.png" /> Jalan Hauling PT. Cokal<br />\
    <img src="styles/legend/TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27_2.png" /> Jalan Hauling PT. DBK<br />' });
var format_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28 = new ol.format.GeoJSON();
var features_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28 = format_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28.readFeatures(json_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28.addFeatures(features_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28);
var lyr_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28, 
                style: style_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28,
                popuplayertitle: 'TRACK_LOGGING_ROAD_DBK_BI_CLUSTER',
                interactive: true,
    title: 'TRACK_LOGGING_ROAD_DBK_BI_CLUSTER<br />\
    <img src="styles/legend/TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28_0.png" /> Jalan Logging PT. KAJR<br />\
    <img src="styles/legend/TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28_1.png" /> Jalan Logging PT. KDP<br />\
    <img src="styles/legend/TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28_2.png" /> Jalan Logging PT. KTA<br />\
    <img src="styles/legend/TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28_3.png" /> Jalan Logging PT. MPP<br />\
    <img src="styles/legend/TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28_4.png" /> Jalan Logging PT. NARS<br />' });
var format_DBKRoadHaulingSTAText_29 = new ol.format.GeoJSON();
var features_DBKRoadHaulingSTAText_29 = format_DBKRoadHaulingSTAText_29.readFeatures(json_DBKRoadHaulingSTAText_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DBKRoadHaulingSTAText_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DBKRoadHaulingSTAText_29.addFeatures(features_DBKRoadHaulingSTAText_29);
var lyr_DBKRoadHaulingSTAText_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DBKRoadHaulingSTAText_29,
maxResolution:0.7001116538065492,
 
                style: style_DBKRoadHaulingSTAText_29,
                popuplayertitle: 'DBK Road Hauling STA Text',
                interactive: false,
                title: '<img src="styles/legend/DBKRoadHaulingSTAText_29.png" /> DBK Road Hauling STA Text'
            });
var format_DBKRoadHaulingSTALine_30 = new ol.format.GeoJSON();
var features_DBKRoadHaulingSTALine_30 = format_DBKRoadHaulingSTALine_30.readFeatures(json_DBKRoadHaulingSTALine_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DBKRoadHaulingSTALine_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DBKRoadHaulingSTALine_30.addFeatures(features_DBKRoadHaulingSTALine_30);
var lyr_DBKRoadHaulingSTALine_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DBKRoadHaulingSTALine_30,
maxResolution:0.7001116538065492,
 
                style: style_DBKRoadHaulingSTALine_30,
                popuplayertitle: 'DBK Road Hauling STA Line',
                interactive: true,
                title: '<img src="styles/legend/DBKRoadHaulingSTALine_30.png" /> DBK Road Hauling STA Line'
            });
var format_PotensiQuarryBatu_31 = new ol.format.GeoJSON();
var features_PotensiQuarryBatu_31 = format_PotensiQuarryBatu_31.readFeatures(json_PotensiQuarryBatu_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiQuarryBatu_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiQuarryBatu_31.addFeatures(features_PotensiQuarryBatu_31);
var lyr_PotensiQuarryBatu_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiQuarryBatu_31,
maxResolution:28.00446615226196,
 
                style: style_PotensiQuarryBatu_31,
                popuplayertitle: 'Potensi Quarry Batu',
                interactive: true,
                title: '<img src="styles/legend/PotensiQuarryBatu_31.png" /> Potensi Quarry Batu'
            });
var format_lom_pit_2507_32 = new ol.format.GeoJSON();
var features_lom_pit_2507_32 = format_lom_pit_2507_32.readFeatures(json_lom_pit_2507_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lom_pit_2507_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lom_pit_2507_32.addFeatures(features_lom_pit_2507_32);
var lyr_lom_pit_2507_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lom_pit_2507_32, 
                style: style_lom_pit_2507_32,
                popuplayertitle: 'lom_pit_2507',
                interactive: false,
                title: '<img src="styles/legend/lom_pit_2507_32.png" /> lom_pit_2507'
            });
var format_DUMP_LOM_48M_33 = new ol.format.GeoJSON();
var features_DUMP_LOM_48M_33 = format_DUMP_LOM_48M_33.readFeatures(json_DUMP_LOM_48M_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DUMP_LOM_48M_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DUMP_LOM_48M_33.addFeatures(features_DUMP_LOM_48M_33);
var lyr_DUMP_LOM_48M_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DUMP_LOM_48M_33, 
                style: style_DUMP_LOM_48M_33,
                popuplayertitle: 'DUMP_LOM_48M',
                interactive: false,
                title: '<img src="styles/legend/DUMP_LOM_48M_33.png" /> DUMP_LOM_48M'
            });
var format_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34 = new ol.format.GeoJSON();
var features_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34 = format_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34.readFeatures(json_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34.addFeatures(features_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34);
var lyr_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34, 
                style: style_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34,
                popuplayertitle: 'Realisasi_Bukaan_Lahan_DBK_2024_TW_IV_-_2025_TW_II_R2',
                interactive: true,
    title: 'Realisasi_Bukaan_Lahan_DBK_2024_TW_IV_-_2025_TW_II_R2<br />\
    <img src="styles/legend/Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34_0.png" /> Bukaan Tambang Aktif<br />\
    <img src="styles/legend/Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34_1.png" /> Gudang Handak Sementara<br />\
    <img src="styles/legend/Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34_2.png" /> Jalan Hauling<br />\
    <img src="styles/legend/Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34_3.png" /> Pelabuhan<br />\
    <img src="styles/legend/Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34_4.png" /> Perumahan Karyawan Tambang<br />\
    <img src="styles/legend/Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34_5.png" /> Rencana Mess<br />\
    <img src="styles/legend/Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34_6.png" /> Timbunan OB (OPD)<br />\
    <img src="styles/legend/Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34_7.png" /> Timbunan Tanah Pucuk<br />\
    <img src="styles/legend/Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34_8.png" /> Workshop<br />' });
var group_Realisasi_Bukaan_Lahan = new ol.layer.Group({
                                layers: [lyr_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34,],
                                fold: 'close',
                                title: 'Realisasi_Bukaan_Lahan'});
var group_Batas_LOM = new ol.layer.Group({
                                layers: [lyr_lom_pit_2507_32,lyr_DUMP_LOM_48M_33,],
                                fold: 'open',
                                title: 'Batas_LOM'});
var group_RoadDesign = new ol.layer.Group({
                                layers: [lyr_DBKRoadHaulingSTAText_29,lyr_DBKRoadHaulingSTALine_30,],
                                fold: 'open',
                                title: 'Road Design'});
var group_Existing = new ol.layer.Group({
                                layers: [lyr_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26,lyr_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27,lyr_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28,],
                                fold: 'close',
                                title: 'Existing'});
var group_PlanStagging = new ol.layer.Group({
                                layers: [lyr_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24,lyr_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25,],
                                fold: 'close',
                                title: 'Plan Stagging'});
var group_KoridorPTKDP = new ol.layer.Group({
                                layers: [lyr_KORIDOR_KDP_22,lyr_KoridordanMainroadKDP_23,],
                                fold: 'close',
                                title: 'Koridor PT. KDP'});
var group_Plan_LA_2025 = new ol.layer.Group({
                                layers: [lyr_Borrow_Area_Permit_EPC_20,lyr_202509_plan_la_jettydbk_jettycokal_21,],
                                fold: 'open',
                                title: 'Plan_LA_2025'});
var group_Database_Lahan_2025 = new ol.layer.Group({
                                layers: [lyr_LA_DBK_2025_Updated_20250917_19,],
                                fold: 'open',
                                title: 'Database_Lahan_2025'});
var group_Database_Lahan_2014 = new ol.layer.Group({
                                layers: [lyr_Lahan_Trase_Jalan_Muara_Laung_17,lyr_Lahan_Trase_Jalan_Ampar_18,],
                                fold: 'close',
                                title: 'Database_Lahan_2014'});
var group_PPKH_SK2014 = new ol.layer.Group({
                                layers: [lyr_Koridor_Jalan_IPPKH_BI_12,lyr_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13,lyr_SaranaPrasaranaIPPKHDBKPolygon_14,lyr_IPPKH_PIT_BI_15,lyr_IPPKH_PIT_DBK_16,],
                                fold: 'close',
                                title: 'PPKH_SK2014'});
var group_BatasITR = new ol.layer.Group({
                                layers: [lyr_JETTY_DBK_BI_CLUSTER_11,],
                                fold: 'close',
                                title: 'Batas ITR'});
var group_BATAS_PPKH_COKAL = new ol.layer.Group({
                                layers: [lyr_PPKH_COKAL_AREA_9,lyr_PPKH_COKAL_POLYLINE_10,],
                                fold: 'close',
                                title: 'BATAS_PPKH_COKAL'});
var group_BatasLainnya = new ol.layer.Group({
                                layers: [lyr_HPH_AREA_DBKBI_CLUSTER_5,lyr_WIUP_6,lyr_IUP_OP_BI_7,lyr_IUP_OP_DBK_8,],
                                fold: 'close',
                                title: 'Batas Ijin'});
var group_Basemap_Imagery = new ol.layer.Group({
                                layers: [lyr_GoogleHybrid_0,lyr_HereWegoSatellite_1,lyr_ESRITopo_2,lyr_ESRISatellite_3,lyr_drone_dbk_segment_a_4,],
                                fold: 'close',
                                title: 'Basemap_Imagery'});

var group_Mining = new ol.layer.Group({
                                    layers: [group_Batas_LOM,],
                                    fold: "close",
                                    title: "Mining"})  
                                     
var group_Infrastrcuture = new ol.layer.Group({
                                layers: [lyr_PotensiQuarryBatu_31,group_RoadDesign],
                                fold: 'close',
                                title: 'Infrastrcuture'});

var group_TraseJalan = new ol.layer.Group({
                                    layers: [group_Existing,group_PlanStagging,group_KoridorPTKDP],
                                    fold: "open",
                                    title: "Trase Jalan"}) 

var group_BatasLahan = new ol.layer.Group({
                                    layers: [group_Plan_LA_2025,group_Database_Lahan_2025,group_Database_Lahan_2014,],
                                    fold: "close",
                                    title: "Batas Lahan"})

var group_BatasIjin = new ol.layer.Group({
                                    layers: [group_PPKH_SK2014,group_BatasITR,group_BatasLainnya,group_BATAS_PPKH_COKAL,],
                                    fold: "open",
                                    title: "Batas Ijin"})

lyr_GoogleHybrid_0.setVisible(false);lyr_HereWegoSatellite_1.setVisible(false);lyr_ESRITopo_2.setVisible(true);lyr_ESRISatellite_3.setVisible(false);lyr_drone_dbk_segment_a_4.setVisible(false);lyr_HPH_AREA_DBKBI_CLUSTER_5.setVisible(true);lyr_WIUP_6.setVisible(true);lyr_IUP_OP_BI_7.setVisible(true);lyr_IUP_OP_DBK_8.setVisible(true);lyr_PPKH_COKAL_AREA_9.setVisible(true);lyr_PPKH_COKAL_POLYLINE_10.setVisible(true);lyr_JETTY_DBK_BI_CLUSTER_11.setVisible(true);lyr_Koridor_Jalan_IPPKH_BI_12.setVisible(true);lyr_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13.setVisible(true);lyr_SaranaPrasaranaIPPKHDBKPolygon_14.setVisible(true);lyr_IPPKH_PIT_BI_15.setVisible(true);lyr_IPPKH_PIT_DBK_16.setVisible(true);lyr_Lahan_Trase_Jalan_Muara_Laung_17.setVisible(false);lyr_Lahan_Trase_Jalan_Ampar_18.setVisible(false);lyr_LA_DBK_2025_Updated_20250917_19.setVisible(false);lyr_Borrow_Area_Permit_EPC_20.setVisible(false);lyr_202509_plan_la_jettydbk_jettycokal_21.setVisible(true);lyr_KORIDOR_KDP_22.setVisible(true);lyr_KoridordanMainroadKDP_23.setVisible(false);lyr_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24.setVisible(false);lyr_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25.setVisible(true);lyr_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26.setVisible(true);lyr_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27.setVisible(true);lyr_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28.setVisible(true);lyr_DBKRoadHaulingSTAText_29.setVisible(true);lyr_DBKRoadHaulingSTALine_30.setVisible(true);lyr_PotensiQuarryBatu_31.setVisible(true);lyr_lom_pit_2507_32.setVisible(true);lyr_DUMP_LOM_48M_33.setVisible(true);lyr_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34.setVisible(false);
var layersList = [group_Basemap_Imagery,group_BatasIjin,group_BatasLahan,group_TraseJalan,group_Infrastrcuture,group_Mining,group_Realisasi_Bukaan_Lahan];
lyr_HPH_AREA_DBKBI_CLUSTER_5.set('fieldAliases', {'NAME': 'NAME', 'LAYER': 'LAYER', 'Perusahaan': 'Perusahaan', 'No': 'No', 'Komoditas': 'Komoditas', 'Luas': 'Luas', 'SK': 'SK', 'Data_Modif': 'Data_Modif', 'Kabupaten': 'Kabupaten', });
lyr_WIUP_6.set('fieldAliases', {'objectid': 'objectid', 'pulau': 'pulau', 'pejabat': 'pejabat', 'id_prov': 'id_prov', 'nama_prov': 'nama_prov', 'id_kab': 'id_kab', 'nama_kab': 'nama_kab', 'jenis_izin': 'jenis_izin', 'badan_usah': 'badan_usah', 'nama_usaha': 'nama_usaha', 'kode_wiup': 'kode_wiup', 'sk_iup': 'sk_iup', 'tgl_berlak': 'tgl_berlak', 'tgl_akhir': 'tgl_akhir', 'kegiatan': 'kegiatan', 'luas_sk': 'luas_sk', 'komoditas': 'komoditas', 'kode_golon': 'kode_golon', 'kode_jnsko': 'kode_jnsko', 'cnc': 'cnc', 'generasi': 'generasi', 'kode_wil': 'kode_wil', 'lokasi': 'lokasi', });
lyr_IUP_OP_BI_7.set('fieldAliases', {'LAYER': 'LAYER', 'Perusahaan': 'Perusahaan', 'Luas': 'Luas', 'No_SK': 'No_SK', 'Status_Izi': 'Status_Izi', });
lyr_IUP_OP_DBK_8.set('fieldAliases', {'LAYER': 'LAYER', 'Perusahaan': 'Perusahaan', 'Luas': 'Luas', 'No_SK': 'No_SK', 'Status_Izi': 'Status_Izi', });
lyr_PPKH_COKAL_AREA_9.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_PPKH_COKAL_POLYLINE_10.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_JETTY_DBK_BI_CLUSTER_11.set('fieldAliases', {'Nama': 'Nama', 'Deskripsi': 'Deskripsi', 'Luas': 'Luas', });
lyr_Koridor_Jalan_IPPKH_BI_12.set('fieldAliases', {'Id': 'Id', });
lyr_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13.set('fieldAliases', {'LENGTH': 'LENGTH', 'Id': 'Id', 'ket': 'ket', 'Lebar': 'Lebar', 'Buffer': 'Buffer', 'Label': 'Label', });
lyr_SaranaPrasaranaIPPKHDBKPolygon_14.set('fieldAliases', {'FID': 'FID', 'Name': 'Name', 'area': 'area', });
lyr_IPPKH_PIT_BI_15.set('fieldAliases', {'LAYER': 'LAYER', 'PINJAM': 'PINJAM', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'NAME': 'NAME', });
lyr_IPPKH_PIT_DBK_16.set('fieldAliases', {'LAYER': 'LAYER', 'Id': 'Id', 'area': 'area', });
lyr_Lahan_Trase_Jalan_Muara_Laung_17.set('fieldAliases', {'LAYER': 'LAYER', 'OBJECTID': 'OBJECTID', 'No_Pendata': 'No_Pendata', 'Pemilik': 'Pemilik', 'Luas_Dig': 'Luas_Dig', 'Luas_Text': 'Luas_Text', 'Prog_Lap': 'Prog_Lap', 'Prog_Acc': 'Prog_Acc', 'Ket_Lap': 'Ket_Lap', 'Ket_Acc': 'Ket_Acc', 'Stat_Lah_C': 'Stat_Lah_C', 'Prog_Lah_C': 'Prog_Lah_C', 'Status_Lhn': 'Status_Lhn', 'Kecamatan': 'Kecamatan', 'Peruntukan': 'Peruntukan', 'Nomor_BA': 'Nomor_BA', 'Reconcile': 'Reconcile', 'Keterangan': 'Keterangan', 'Bts_Area': 'Bts_Area', 'Note_Lap': 'Note_Lap', 'Segment': 'Segment', 'NoU': 'NoU', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Foto_Pemil': 'Foto_Pemil', 'Ket_DJR': 'Ket_DJR', });
lyr_Lahan_Trase_Jalan_Ampar_18.set('fieldAliases', {'LAYER': 'LAYER', 'OBJECTID': 'OBJECTID', 'No_Pendata': 'No_Pendata', 'Pemilik': 'Pemilik', 'Luas_Dig': 'Luas_Dig', 'Luas_Text': 'Luas_Text', 'Prog_Lap': 'Prog_Lap', 'Prog_Acc': 'Prog_Acc', 'Ket_Lap': 'Ket_Lap', 'Ket_Acc': 'Ket_Acc', 'Stat_Lah_C': 'Stat_Lah_C', 'Prog_Lah_C': 'Prog_Lah_C', 'Status_Lhn': 'Status_Lhn', 'Kecamatan': 'Kecamatan', 'Peruntukan': 'Peruntukan', 'Nomor_BA': 'Nomor_BA', 'Reconcile': 'Reconcile', 'Keterangan': 'Keterangan', 'Bts_Area': 'Bts_Area', 'Note_Lap': 'Note_Lap', 'Segment': 'Segment', 'NoU': 'NoU', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Foto_Pemil': 'Foto_Pemil', 'Ket_DJR': 'Ket_DJR', });
lyr_LA_DBK_2025_Updated_20250917_19.set('fieldAliases', {'LAYER': 'LAYER', 'OBJECTID': 'OBJECTID', 'No_Pendata': 'No_Pendata', 'Pemilik': 'Pemilik', 'Luas_Dig': 'Luas_Dig', 'Luas_Text': 'Luas_Text', 'Prog_Lap': 'Prog_Lap', 'Prog_Acc': 'Prog_Acc', 'Ket_Lap': 'Ket_Lap', 'Ket_Acc': 'Ket_Acc', 'Stat_Lah_C': 'Stat_Lah_C', 'Prog_Lah_C': 'Prog_Lah_C', 'Status_Lhn': 'Status_Lhn', 'Kecamatan': 'Kecamatan', 'Peruntukan': 'Peruntukan', 'Nomor_BA': 'Nomor_BA', 'Reconcile': 'Reconcile', 'Keterangan': 'Keterangan', 'Bts_Area': 'Bts_Area', 'Note_Lap': 'Note_Lap', 'Segment': 'Segment', 'NoU': 'NoU', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Foto_Pemil': 'Foto_Pemil', 'Ket_DJR': 'Ket_DJR', 'path': 'path', });
lyr_Borrow_Area_Permit_EPC_20.set('fieldAliases', {'LAYER': 'LAYER', 'GM_TYPE': 'GM_TYPE', 'MAP_NAME': 'MAP_NAME', 'DXF_HATCH_': 'DXF_HATCH_', 'ELEVATION': 'ELEVATION', 'CLOSED': 'CLOSED', 'BORDER_STY': 'BORDER_STY', 'BORDER_COL': 'BORDER_COL', 'BORDER_WID': 'BORDER_WID', 'FILL_STYLE': 'FILL_STYLE', 'FILL_COLOR': 'FILL_COLOR', });
lyr_202509_plan_la_jettydbk_jettycokal_21.set('fieldAliases', {'Id': 'Id', 'Luas': 'Luas', 'layer': 'layer', 'path': 'path', });
lyr_KORIDOR_KDP_22.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Shape_Leng': 'Shape_Leng', });
lyr_KoridordanMainroadKDP_23.set('fieldAliases', {'Name': 'Name', 'FolderPath': 'FolderPath', 'SymbolID': 'SymbolID', 'AltMode': 'AltMode', 'Base': 'Base', 'Clamped': 'Clamped', 'Extruded': 'Extruded', 'TimeSpan': 'TimeSpan', 'TimeStamp': 'TimeStamp', 'BeginTime': 'BeginTime', 'EndTime': 'EndTime', 'Snippet': 'Snippet', 'PopupInfo': 'PopupInfo', 'Shape_Leng': 'Shape_Leng', 'Id': 'Id', 'Shape_Le_1': 'Shape_Le_1', 'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', 'Visible': 'Visible', 'Points': 'Points', 'StartTime': 'StartTime', 'ElapsedTim': 'ElapsedTim', 'Length': 'Length', 'AvgSpeed': 'AvgSpeed', 'Link': 'Link', 'TrackName': 'TrackName', 'Position': 'Position', 'Time': 'Time', 'Altitude': 'Altitude', 'LegLength': 'LegLength', 'LegTime': 'LegTime', 'LegSpeed': 'LegSpeed', 'LegCourse': 'LegCourse', });
lyr_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24.set('fieldAliases', {'Nama': 'Nama', 'Deskripsi': 'Deskripsi', 'PjgRuas': 'PjgRuas', 'PjgTotal': 'PjgTotal', });
lyr_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25.set('fieldAliases', {'Nama': 'Nama', 'Deskripsi': 'Deskripsi', 'PjgRuas': 'PjgRuas', 'PjgTotal': 'PjgTotal', });
lyr_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26.set('fieldAliases', {'Nama': 'Nama', 'Deskripsi': 'Deskripsi', 'PjgRuas': 'PjgRuas', 'PjgTotal': 'PjgTotal', });
lyr_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27.set('fieldAliases', {'Nama': 'Nama', 'Deskripsi': 'Deskripsi', 'PjgRuas': 'PjgRuas', 'PjgTotal': 'PjgTotal', });
lyr_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28.set('fieldAliases', {'Nama': 'Nama', 'Deskripsi': 'Deskripsi', 'PjgRuas': 'PjgRuas', 'PjgTotal': 'PjgTotal', });
lyr_DBKRoadHaulingSTAText_29.set('fieldAliases', {'TEXTSTRING': 'TEXTSTRING', 'TEXT_SIZE': 'TEXT_SIZE', 'TEXT_ANGLE': 'TEXT_ANGLE', });
lyr_DBKRoadHaulingSTALine_30.set('fieldAliases', {});
lyr_PotensiQuarryBatu_31.set('fieldAliases', {'no': 'no', 'easting': 'easting', 'northing': 'northing', 'nama_lokas': 'nama_lokas', 'jenis_mtr': 'jenis_mtr', 'volume': 'volume', 'satuan': 'satuan', 'akses_jln': 'akses_jln', 'segment': 'segment', });
lyr_lom_pit_2507_32.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_DUMP_LOM_48M_33.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34.set('fieldAliases', {'Id': 'Id', 'Nama': 'Nama', 'Bulan': 'Bulan', 'Keterangan': 'Keterangan', 'Luas': 'Luas', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_HPH_AREA_DBKBI_CLUSTER_5.set('fieldImages', {'NAME': 'TextEdit', 'LAYER': 'TextEdit', 'Perusahaan': 'TextEdit', 'No': 'Range', 'Komoditas': 'TextEdit', 'Luas': 'TextEdit', 'SK': 'TextEdit', 'Data_Modif': 'TextEdit', 'Kabupaten': 'TextEdit', });
lyr_WIUP_6.set('fieldImages', {'objectid': 'TextEdit', 'pulau': 'TextEdit', 'pejabat': 'TextEdit', 'id_prov': 'TextEdit', 'nama_prov': 'TextEdit', 'id_kab': 'TextEdit', 'nama_kab': 'TextEdit', 'jenis_izin': 'TextEdit', 'badan_usah': 'TextEdit', 'nama_usaha': 'TextEdit', 'kode_wiup': 'TextEdit', 'sk_iup': 'TextEdit', 'tgl_berlak': 'TextEdit', 'tgl_akhir': 'TextEdit', 'kegiatan': 'TextEdit', 'luas_sk': 'TextEdit', 'komoditas': 'TextEdit', 'kode_golon': 'TextEdit', 'kode_jnsko': 'TextEdit', 'cnc': 'TextEdit', 'generasi': 'TextEdit', 'kode_wil': 'TextEdit', 'lokasi': 'TextEdit', });
lyr_IUP_OP_BI_7.set('fieldImages', {'LAYER': 'TextEdit', 'Perusahaan': 'TextEdit', 'Luas': 'TextEdit', 'No_SK': 'TextEdit', 'Status_Izi': 'TextEdit', });
lyr_IUP_OP_DBK_8.set('fieldImages', {'LAYER': 'TextEdit', 'Perusahaan': 'TextEdit', 'Luas': 'TextEdit', 'No_SK': 'TextEdit', 'Status_Izi': 'TextEdit', });
lyr_PPKH_COKAL_AREA_9.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_PPKH_COKAL_POLYLINE_10.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_JETTY_DBK_BI_CLUSTER_11.set('fieldImages', {'Nama': 'TextEdit', 'Deskripsi': 'TextEdit', 'Luas': 'TextEdit', });
lyr_Koridor_Jalan_IPPKH_BI_12.set('fieldImages', {'Id': 'Range', });
lyr_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13.set('fieldImages', {'LENGTH': 'TextEdit', 'Id': 'TextEdit', 'ket': 'TextEdit', 'Lebar': 'TextEdit', 'Buffer': 'TextEdit', 'Label': 'TextEdit', });
lyr_SaranaPrasaranaIPPKHDBKPolygon_14.set('fieldImages', {'FID': 'TextEdit', 'Name': 'TextEdit', 'area': 'TextEdit', });
lyr_IPPKH_PIT_BI_15.set('fieldImages', {'LAYER': 'TextEdit', 'PINJAM': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'NAME': 'TextEdit', });
lyr_IPPKH_PIT_DBK_16.set('fieldImages', {'LAYER': 'TextEdit', 'Id': 'Range', 'area': 'TextEdit', });
lyr_Lahan_Trase_Jalan_Muara_Laung_17.set('fieldImages', {'LAYER': 'TextEdit', 'OBJECTID': 'Range', 'No_Pendata': 'TextEdit', 'Pemilik': 'TextEdit', 'Luas_Dig': 'TextEdit', 'Luas_Text': 'TextEdit', 'Prog_Lap': 'TextEdit', 'Prog_Acc': 'TextEdit', 'Ket_Lap': 'TextEdit', 'Ket_Acc': 'TextEdit', 'Stat_Lah_C': 'TextEdit', 'Prog_Lah_C': 'TextEdit', 'Status_Lhn': 'TextEdit', 'Kecamatan': 'TextEdit', 'Peruntukan': 'TextEdit', 'Nomor_BA': 'TextEdit', 'Reconcile': 'TextEdit', 'Keterangan': 'TextEdit', 'Bts_Area': 'TextEdit', 'Note_Lap': 'TextEdit', 'Segment': 'TextEdit', 'NoU': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Foto_Pemil': 'TextEdit', 'Ket_DJR': 'TextEdit', });
lyr_Lahan_Trase_Jalan_Ampar_18.set('fieldImages', {'LAYER': 'TextEdit', 'OBJECTID': 'Range', 'No_Pendata': 'TextEdit', 'Pemilik': 'TextEdit', 'Luas_Dig': 'TextEdit', 'Luas_Text': 'TextEdit', 'Prog_Lap': 'TextEdit', 'Prog_Acc': 'TextEdit', 'Ket_Lap': 'TextEdit', 'Ket_Acc': 'TextEdit', 'Stat_Lah_C': 'TextEdit', 'Prog_Lah_C': 'TextEdit', 'Status_Lhn': 'TextEdit', 'Kecamatan': 'TextEdit', 'Peruntukan': 'TextEdit', 'Nomor_BA': 'TextEdit', 'Reconcile': 'TextEdit', 'Keterangan': 'TextEdit', 'Bts_Area': 'TextEdit', 'Note_Lap': 'TextEdit', 'Segment': 'TextEdit', 'NoU': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Foto_Pemil': 'TextEdit', 'Ket_DJR': 'TextEdit', });
lyr_LA_DBK_2025_Updated_20250917_19.set('fieldImages', {'LAYER': 'TextEdit', 'OBJECTID': 'Range', 'No_Pendata': 'TextEdit', 'Pemilik': 'TextEdit', 'Luas_Dig': 'TextEdit', 'Luas_Text': 'TextEdit', 'Prog_Lap': 'TextEdit', 'Prog_Acc': 'TextEdit', 'Ket_Lap': 'TextEdit', 'Ket_Acc': 'TextEdit', 'Stat_Lah_C': 'TextEdit', 'Prog_Lah_C': 'TextEdit', 'Status_Lhn': 'TextEdit', 'Kecamatan': 'TextEdit', 'Peruntukan': 'TextEdit', 'Nomor_BA': 'TextEdit', 'Reconcile': 'TextEdit', 'Keterangan': 'TextEdit', 'Bts_Area': 'TextEdit', 'Note_Lap': 'TextEdit', 'Segment': 'TextEdit', 'NoU': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Foto_Pemil': 'TextEdit', 'Ket_DJR': 'TextEdit', 'path': 'TextEdit', });
lyr_Borrow_Area_Permit_EPC_20.set('fieldImages', {'LAYER': 'TextEdit', 'GM_TYPE': 'TextEdit', 'MAP_NAME': 'TextEdit', 'DXF_HATCH_': 'Range', 'ELEVATION': 'Range', 'CLOSED': 'TextEdit', 'BORDER_STY': 'TextEdit', 'BORDER_COL': 'TextEdit', 'BORDER_WID': 'Range', 'FILL_STYLE': 'TextEdit', 'FILL_COLOR': 'TextEdit', });
lyr_202509_plan_la_jettydbk_jettycokal_21.set('fieldImages', {'Id': 'Range', 'Luas': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_KORIDOR_KDP_22.set('fieldImages', {'OBJECTID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_KoridordanMainroadKDP_23.set('fieldImages', {'Name': 'TextEdit', 'FolderPath': 'TextEdit', 'SymbolID': 'TextEdit', 'AltMode': 'Range', 'Base': 'TextEdit', 'Clamped': 'Range', 'Extruded': 'Range', 'TimeSpan': 'Range', 'TimeStamp': 'Range', 'BeginTime': 'TextEdit', 'EndTime': 'TextEdit', 'Snippet': 'TextEdit', 'PopupInfo': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Id': 'Range', 'Shape_Le_1': 'TextEdit', 'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', 'Visible': 'TextEdit', 'Points': 'TextEdit', 'StartTime': 'TextEdit', 'ElapsedTim': 'TextEdit', 'Length': 'TextEdit', 'AvgSpeed': 'TextEdit', 'Link': 'TextEdit', 'TrackName': 'TextEdit', 'Position': 'TextEdit', 'Time': 'TextEdit', 'Altitude': 'TextEdit', 'LegLength': 'TextEdit', 'LegTime': 'TextEdit', 'LegSpeed': 'TextEdit', 'LegCourse': 'TextEdit', });
lyr_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24.set('fieldImages', {'Nama': 'TextEdit', 'Deskripsi': 'TextEdit', 'PjgRuas': 'TextEdit', 'PjgTotal': 'TextEdit', });
lyr_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25.set('fieldImages', {'Nama': 'TextEdit', 'Deskripsi': 'TextEdit', 'PjgRuas': 'TextEdit', 'PjgTotal': 'TextEdit', });
lyr_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26.set('fieldImages', {'Nama': 'TextEdit', 'Deskripsi': 'TextEdit', 'PjgRuas': 'TextEdit', 'PjgTotal': 'TextEdit', });
lyr_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27.set('fieldImages', {'Nama': 'TextEdit', 'Deskripsi': 'TextEdit', 'PjgRuas': 'TextEdit', 'PjgTotal': 'TextEdit', });
lyr_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28.set('fieldImages', {'Nama': 'TextEdit', 'Deskripsi': 'TextEdit', 'PjgRuas': 'TextEdit', 'PjgTotal': 'TextEdit', });
lyr_DBKRoadHaulingSTAText_29.set('fieldImages', {'TEXTSTRING': 'TextEdit', 'TEXT_SIZE': 'TextEdit', 'TEXT_ANGLE': 'TextEdit', });
lyr_DBKRoadHaulingSTALine_30.set('fieldImages', {});
lyr_PotensiQuarryBatu_31.set('fieldImages', {'no': 'TextEdit', 'easting': 'TextEdit', 'northing': 'TextEdit', 'nama_lokas': 'TextEdit', 'jenis_mtr': 'TextEdit', 'volume': 'TextEdit', 'satuan': 'TextEdit', 'akses_jln': 'TextEdit', 'segment': 'TextEdit', });
lyr_lom_pit_2507_32.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_DUMP_LOM_48M_33.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34.set('fieldImages', {'Id': 'TextEdit', 'Nama': 'TextEdit', 'Bulan': 'TextEdit', 'Keterangan': 'TextEdit', 'Luas': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_HPH_AREA_DBKBI_CLUSTER_5.set('fieldLabels', {'NAME': 'inline label - visible with data', 'LAYER': 'inline label - visible with data', 'Perusahaan': 'inline label - visible with data', 'No': 'inline label - visible with data', 'Komoditas': 'inline label - visible with data', 'Luas': 'inline label - visible with data', 'SK': 'inline label - visible with data', 'Data_Modif': 'inline label - visible with data', 'Kabupaten': 'inline label - visible with data', });
lyr_WIUP_6.set('fieldLabels', {'objectid': 'inline label - visible with data', 'pulau': 'inline label - visible with data', 'pejabat': 'inline label - visible with data', 'id_prov': 'inline label - visible with data', 'nama_prov': 'inline label - visible with data', 'id_kab': 'inline label - visible with data', 'nama_kab': 'inline label - visible with data', 'jenis_izin': 'inline label - visible with data', 'badan_usah': 'inline label - visible with data', 'nama_usaha': 'inline label - visible with data', 'kode_wiup': 'inline label - visible with data', 'sk_iup': 'inline label - visible with data', 'tgl_berlak': 'inline label - visible with data', 'tgl_akhir': 'inline label - visible with data', 'kegiatan': 'inline label - visible with data', 'luas_sk': 'inline label - visible with data', 'komoditas': 'inline label - visible with data', 'kode_golon': 'inline label - visible with data', 'kode_jnsko': 'inline label - visible with data', 'cnc': 'inline label - visible with data', 'generasi': 'inline label - visible with data', 'kode_wil': 'inline label - visible with data', 'lokasi': 'inline label - visible with data', });
lyr_IUP_OP_BI_7.set('fieldLabels', {'LAYER': 'inline label - visible with data', 'Perusahaan': 'inline label - visible with data', 'Luas': 'inline label - visible with data', 'No_SK': 'inline label - visible with data', 'Status_Izi': 'inline label - visible with data', });
lyr_IUP_OP_DBK_8.set('fieldLabels', {'LAYER': 'inline label - visible with data', 'Perusahaan': 'inline label - visible with data', 'Luas': 'inline label - visible with data', 'No_SK': 'inline label - visible with data', 'Status_Izi': 'inline label - visible with data', });
lyr_PPKH_COKAL_AREA_9.set('fieldLabels', {'FID_': 'no label', 'Entity': 'no label', 'Layer': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', });
lyr_PPKH_COKAL_POLYLINE_10.set('fieldLabels', {'FID_': 'no label', 'Entity': 'no label', 'Layer': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', });
lyr_JETTY_DBK_BI_CLUSTER_11.set('fieldLabels', {'Nama': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'Luas': 'inline label - visible with data', });
lyr_Koridor_Jalan_IPPKH_BI_12.set('fieldLabels', {'Id': 'inline label - visible with data', });
lyr_Koridor_Jalan_FINAL_942012_rev_18_10_2012_13.set('fieldLabels', {'LENGTH': 'inline label - visible with data', 'Id': 'inline label - visible with data', 'ket': 'inline label - visible with data', 'Lebar': 'inline label - visible with data', 'Buffer': 'inline label - visible with data', 'Label': 'inline label - visible with data', });
lyr_SaranaPrasaranaIPPKHDBKPolygon_14.set('fieldLabels', {'FID': 'inline label - visible with data', 'Name': 'inline label - visible with data', 'area': 'inline label - visible with data', });
lyr_IPPKH_PIT_BI_15.set('fieldLabels', {'LAYER': 'inline label - visible with data', 'PINJAM': 'inline label - visible with data', 'AREA': 'inline label - visible with data', 'PERIMETER': 'inline label - visible with data', 'NAME': 'inline label - visible with data', });
lyr_IPPKH_PIT_DBK_16.set('fieldLabels', {'LAYER': 'inline label - visible with data', 'Id': 'inline label - visible with data', 'area': 'inline label - visible with data', });
lyr_Lahan_Trase_Jalan_Muara_Laung_17.set('fieldLabels', {'LAYER': 'inline label - visible with data', 'OBJECTID': 'inline label - visible with data', 'No_Pendata': 'inline label - visible with data', 'Pemilik': 'inline label - visible with data', 'Luas_Dig': 'inline label - visible with data', 'Luas_Text': 'inline label - visible with data', 'Prog_Lap': 'inline label - visible with data', 'Prog_Acc': 'inline label - visible with data', 'Ket_Lap': 'inline label - visible with data', 'Ket_Acc': 'inline label - visible with data', 'Stat_Lah_C': 'inline label - visible with data', 'Prog_Lah_C': 'inline label - visible with data', 'Status_Lhn': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Peruntukan': 'inline label - visible with data', 'Nomor_BA': 'inline label - visible with data', 'Reconcile': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', 'Bts_Area': 'inline label - visible with data', 'Note_Lap': 'inline label - visible with data', 'Segment': 'inline label - visible with data', 'NoU': 'inline label - visible with data', 'Shape_Leng': 'inline label - visible with data', 'Shape_Area': 'inline label - visible with data', 'Foto_Pemil': 'inline label - visible with data', 'Ket_DJR': 'inline label - visible with data', });
lyr_Lahan_Trase_Jalan_Ampar_18.set('fieldLabels', {'LAYER': 'inline label - visible with data', 'OBJECTID': 'inline label - visible with data', 'No_Pendata': 'inline label - visible with data', 'Pemilik': 'inline label - visible with data', 'Luas_Dig': 'inline label - visible with data', 'Luas_Text': 'inline label - visible with data', 'Prog_Lap': 'inline label - visible with data', 'Prog_Acc': 'inline label - visible with data', 'Ket_Lap': 'inline label - visible with data', 'Ket_Acc': 'inline label - visible with data', 'Stat_Lah_C': 'inline label - visible with data', 'Prog_Lah_C': 'inline label - visible with data', 'Status_Lhn': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Peruntukan': 'inline label - visible with data', 'Nomor_BA': 'inline label - visible with data', 'Reconcile': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', 'Bts_Area': 'inline label - visible with data', 'Note_Lap': 'inline label - visible with data', 'Segment': 'inline label - visible with data', 'NoU': 'inline label - visible with data', 'Shape_Leng': 'inline label - visible with data', 'Shape_Area': 'inline label - visible with data', 'Foto_Pemil': 'inline label - visible with data', 'Ket_DJR': 'inline label - visible with data', });
lyr_LA_DBK_2025_Updated_20250917_19.set('fieldLabels', {'LAYER': 'no label', 'OBJECTID': 'no label', 'No_Pendata': 'no label', 'Pemilik': 'no label', 'Luas_Dig': 'no label', 'Luas_Text': 'no label', 'Prog_Lap': 'no label', 'Prog_Acc': 'no label', 'Ket_Lap': 'no label', 'Ket_Acc': 'no label', 'Stat_Lah_C': 'no label', 'Prog_Lah_C': 'no label', 'Status_Lhn': 'no label', 'Kecamatan': 'no label', 'Peruntukan': 'no label', 'Nomor_BA': 'no label', 'Reconcile': 'no label', 'Keterangan': 'no label', 'Bts_Area': 'no label', 'Note_Lap': 'no label', 'Segment': 'no label', 'NoU': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Foto_Pemil': 'no label', 'Ket_DJR': 'no label', 'path': 'no label', });
lyr_Borrow_Area_Permit_EPC_20.set('fieldLabels', {'LAYER': 'inline label - visible with data', 'GM_TYPE': 'inline label - visible with data', 'MAP_NAME': 'inline label - visible with data', 'DXF_HATCH_': 'inline label - visible with data', 'ELEVATION': 'inline label - visible with data', 'CLOSED': 'inline label - visible with data', 'BORDER_STY': 'inline label - visible with data', 'BORDER_COL': 'inline label - visible with data', 'BORDER_WID': 'inline label - visible with data', 'FILL_STYLE': 'inline label - visible with data', 'FILL_COLOR': 'inline label - visible with data', });
lyr_202509_plan_la_jettydbk_jettycokal_21.set('fieldLabels', {'Id': 'no label', 'Luas': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_KORIDOR_KDP_22.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'Shape_Leng': 'inline label - visible with data', });
lyr_KoridordanMainroadKDP_23.set('fieldLabels', {'Name': 'no label', 'FolderPath': 'no label', 'SymbolID': 'no label', 'AltMode': 'no label', 'Base': 'no label', 'Clamped': 'no label', 'Extruded': 'no label', 'TimeSpan': 'no label', 'TimeStamp': 'no label', 'BeginTime': 'no label', 'EndTime': 'no label', 'Snippet': 'no label', 'PopupInfo': 'no label', 'Shape_Leng': 'no label', 'Id': 'no label', 'Shape_Le_1': 'no label', 'FID_': 'no label', 'Entity': 'no label', 'Layer': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', 'Visible': 'no label', 'Points': 'no label', 'StartTime': 'no label', 'ElapsedTim': 'no label', 'Length': 'no label', 'AvgSpeed': 'no label', 'Link': 'no label', 'TrackName': 'no label', 'Position': 'no label', 'Time': 'no label', 'Altitude': 'no label', 'LegLength': 'no label', 'LegTime': 'no label', 'LegSpeed': 'no label', 'LegCourse': 'no label', });
lyr_STAGE_DEVELOPMENT_HAULING_ROAD_DBK_BI_CLUSTER_24.set('fieldLabels', {'Nama': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'PjgRuas': 'inline label - visible with data', 'PjgTotal': 'inline label - visible with data', });
lyr_RENCANA_BUKAAN_JALAN_HAULING_ALTERNATIF_25.set('fieldLabels', {'Nama': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'PjgRuas': 'inline label - visible with data', 'PjgTotal': 'inline label - visible with data', });
lyr_TRACK_SURVEY_ROAD_DBK_BI_CLUSTER_26.set('fieldLabels', {'Nama': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'PjgRuas': 'inline label - visible with data', 'PjgTotal': 'inline label - visible with data', });
lyr_TRACK_HAULING_ROAD_DBK_BI_CLUSTER_27.set('fieldLabels', {'Nama': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'PjgRuas': 'inline label - visible with data', 'PjgTotal': 'inline label - visible with data', });
lyr_TRACK_LOGGING_ROAD_DBK_BI_CLUSTER_28.set('fieldLabels', {'Nama': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'PjgRuas': 'inline label - visible with data', 'PjgTotal': 'inline label - visible with data', });
lyr_DBKRoadHaulingSTAText_29.set('fieldLabels', {'TEXTSTRING': 'inline label - visible with data', 'TEXT_SIZE': 'inline label - visible with data', 'TEXT_ANGLE': 'inline label - visible with data', });
lyr_DBKRoadHaulingSTALine_30.set('fieldLabels', {});
lyr_PotensiQuarryBatu_31.set('fieldLabels', {'no': 'inline label - visible with data', 'easting': 'inline label - visible with data', 'northing': 'inline label - visible with data', 'nama_lokas': 'inline label - visible with data', 'jenis_mtr': 'inline label - visible with data', 'volume': 'inline label - visible with data', 'satuan': 'inline label - visible with data', 'akses_jln': 'inline label - visible with data', 'segment': 'inline label - visible with data', });
lyr_lom_pit_2507_32.set('fieldLabels', {'FID_': 'inline label - visible with data', 'Entity': 'inline label - visible with data', 'Layer': 'inline label - visible with data', 'Color': 'inline label - visible with data', 'Linetype': 'inline label - visible with data', 'Elevation': 'inline label - visible with data', 'LineWt': 'inline label - visible with data', 'RefName': 'inline label - visible with data', });
lyr_DUMP_LOM_48M_33.set('fieldLabels', {'FID_': 'inline label - visible with data', 'Entity': 'inline label - visible with data', 'Layer': 'inline label - visible with data', 'Color': 'inline label - visible with data', 'Linetype': 'inline label - visible with data', 'Elevation': 'inline label - visible with data', 'LineWt': 'inline label - visible with data', 'RefName': 'inline label - visible with data', });
lyr_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34.set('fieldLabels', {'Id': 'inline label - visible with data', 'Nama': 'inline label - visible with data', 'Bulan': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', 'Luas': 'inline label - visible with data', 'Shape_Leng': 'inline label - visible with data', 'Shape_Area': 'inline label - visible with data', });
lyr_Realisasi_Bukaan_Lahan_DBK_2024_TW_IV__2025_TW_II_R2_34.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});