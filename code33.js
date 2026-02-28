gdjs.evrenlerCode = {};
gdjs.evrenlerCode.localVariables = [];
gdjs.evrenlerCode.idToCallbackMap = new Map();
gdjs.evrenlerCode.GDarkaplanObjects1= [];
gdjs.evrenlerCode.GDarkaplanObjects2= [];
gdjs.evrenlerCode.GDevrenler_9595kutuObjects1= [];
gdjs.evrenlerCode.GDevrenler_9595kutuObjects2= [];
gdjs.evrenlerCode.GDevrenler_9595textObjects1= [];
gdjs.evrenlerCode.GDevrenler_9595textObjects2= [];
gdjs.evrenlerCode.GDplatform_9595butonObjects1= [];
gdjs.evrenlerCode.GDplatform_9595butonObjects2= [];
gdjs.evrenlerCode.GDorman_9595butonObjects1= [];
gdjs.evrenlerCode.GDorman_9595butonObjects2= [];
gdjs.evrenlerCode.GDun_9595butonObjects1= [];
gdjs.evrenlerCode.GDun_9595butonObjects2= [];
gdjs.evrenlerCode.GDlab_9595butonObjects1= [];
gdjs.evrenlerCode.GDlab_9595butonObjects2= [];
gdjs.evrenlerCode.GDlab_9595textObjects1= [];
gdjs.evrenlerCode.GDlab_9595textObjects2= [];
gdjs.evrenlerCode.GDorman_9595textObjects1= [];
gdjs.evrenlerCode.GDorman_9595textObjects2= [];
gdjs.evrenlerCode.GDtekno_9595butonObjects1= [];
gdjs.evrenlerCode.GDtekno_9595butonObjects2= [];
gdjs.evrenlerCode.GDtekno_9595textObjects1= [];
gdjs.evrenlerCode.GDtekno_9595textObjects2= [];
gdjs.evrenlerCode.GDpasta_9595butonObjects1= [];
gdjs.evrenlerCode.GDpasta_9595butonObjects2= [];
gdjs.evrenlerCode.GDpasta_9595textObjects1= [];
gdjs.evrenlerCode.GDpasta_9595textObjects2= [];
gdjs.evrenlerCode.GDs_95252rpriz_9595textObjects1= [];
gdjs.evrenlerCode.GDs_95252rpriz_9595textObjects2= [];
gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects1= [];
gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects2= [];
gdjs.evrenlerCode.GDmakarna_9595butonObjects1= [];
gdjs.evrenlerCode.GDmakarna_9595butonObjects2= [];
gdjs.evrenlerCode.GDmakarna_9595textObjects1= [];
gdjs.evrenlerCode.GDmakarna_9595textObjects2= [];
gdjs.evrenlerCode.GDfantastik_9595butonObjects1= [];
gdjs.evrenlerCode.GDfantastik_9595butonObjects2= [];
gdjs.evrenlerCode.GDfantastik_9595textObjects1= [];
gdjs.evrenlerCode.GDfantastik_9595textObjects2= [];
gdjs.evrenlerCode.GDgeri_9595butonObjects1= [];
gdjs.evrenlerCode.GDgeri_9595butonObjects2= [];
gdjs.evrenlerCode.GDgeri_9595textObjects1= [];
gdjs.evrenlerCode.GDgeri_9595textObjects2= [];


gdjs.evrenlerCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("platform_buton"), gdjs.evrenlerCode.GDplatform_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.evrenlerCode.GDplatform_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.evrenlerCode.GDplatform_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.evrenlerCode.GDplatform_9595butonObjects1[k] = gdjs.evrenlerCode.GDplatform_9595butonObjects1[i];
        ++k;
    }
}
gdjs.evrenlerCode.GDplatform_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23841500);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "un evreni2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("lab_buton"), gdjs.evrenlerCode.GDlab_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.evrenlerCode.GDlab_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.evrenlerCode.GDlab_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.evrenlerCode.GDlab_9595butonObjects1[k] = gdjs.evrenlerCode.GDlab_9595butonObjects1[i];
        ++k;
    }
}
gdjs.evrenlerCode.GDlab_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23842684);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "laboratuvar evreni2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("orman_buton"), gdjs.evrenlerCode.GDorman_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.evrenlerCode.GDorman_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.evrenlerCode.GDorman_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.evrenlerCode.GDorman_9595butonObjects1[k] = gdjs.evrenlerCode.GDorman_9595butonObjects1[i];
        ++k;
    }
}
gdjs.evrenlerCode.GDorman_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23844132);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "orman giriş2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("tekno_buton"), gdjs.evrenlerCode.GDtekno_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.evrenlerCode.GDtekno_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.evrenlerCode.GDtekno_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.evrenlerCode.GDtekno_9595butonObjects1[k] = gdjs.evrenlerCode.GDtekno_9595butonObjects1[i];
        ++k;
    }
}
gdjs.evrenlerCode.GDtekno_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23845476);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "teknolojimonologue4", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("pasta_buton"), gdjs.evrenlerCode.GDpasta_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.evrenlerCode.GDpasta_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.evrenlerCode.GDpasta_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.evrenlerCode.GDpasta_9595butonObjects1[k] = gdjs.evrenlerCode.GDpasta_9595butonObjects1[i];
        ++k;
    }
}
gdjs.evrenlerCode.GDpasta_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23846900);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "İsimsiz sahne2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("sürpriz_buton"), gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects1[k] = gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects1[i];
        ++k;
    }
}
gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23848356);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "odaanimasyon2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("makarna_buton"), gdjs.evrenlerCode.GDmakarna_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.evrenlerCode.GDmakarna_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.evrenlerCode.GDmakarna_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.evrenlerCode.GDmakarna_9595butonObjects1[k] = gdjs.evrenlerCode.GDmakarna_9595butonObjects1[i];
        ++k;
    }
}
gdjs.evrenlerCode.GDmakarna_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23849708);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "makarna2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("fantastik_buton"), gdjs.evrenlerCode.GDfantastik_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.evrenlerCode.GDfantastik_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.evrenlerCode.GDfantastik_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.evrenlerCode.GDfantastik_9595butonObjects1[k] = gdjs.evrenlerCode.GDfantastik_9595butonObjects1[i];
        ++k;
    }
}
gdjs.evrenlerCode.GDfantastik_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23850820);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fantastik evren2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("geri_buton"), gdjs.evrenlerCode.GDgeri_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.evrenlerCode.GDgeri_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.evrenlerCode.GDgeri_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.evrenlerCode.GDgeri_9595butonObjects1[k] = gdjs.evrenlerCode.GDgeri_9595butonObjects1[i];
        ++k;
    }
}
gdjs.evrenlerCode.GDgeri_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23852076);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "son", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.evrenlerCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.evrenlerCode.GDarkaplanObjects1.length = 0;
gdjs.evrenlerCode.GDarkaplanObjects2.length = 0;
gdjs.evrenlerCode.GDevrenler_9595kutuObjects1.length = 0;
gdjs.evrenlerCode.GDevrenler_9595kutuObjects2.length = 0;
gdjs.evrenlerCode.GDevrenler_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDevrenler_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDplatform_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDplatform_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDorman_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDorman_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDun_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDun_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDlab_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDlab_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDlab_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDlab_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDorman_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDorman_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDtekno_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDtekno_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDtekno_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDtekno_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDpasta_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDpasta_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDpasta_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDpasta_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDs_95252rpriz_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDs_95252rpriz_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDmakarna_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDmakarna_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDmakarna_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDmakarna_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDfantastik_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDfantastik_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDfantastik_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDfantastik_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDgeri_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDgeri_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDgeri_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDgeri_9595textObjects2.length = 0;

gdjs.evrenlerCode.eventsList0(runtimeScene);
gdjs.evrenlerCode.GDarkaplanObjects1.length = 0;
gdjs.evrenlerCode.GDarkaplanObjects2.length = 0;
gdjs.evrenlerCode.GDevrenler_9595kutuObjects1.length = 0;
gdjs.evrenlerCode.GDevrenler_9595kutuObjects2.length = 0;
gdjs.evrenlerCode.GDevrenler_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDevrenler_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDplatform_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDplatform_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDorman_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDorman_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDun_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDun_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDlab_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDlab_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDlab_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDlab_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDorman_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDorman_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDtekno_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDtekno_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDtekno_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDtekno_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDpasta_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDpasta_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDpasta_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDpasta_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDs_95252rpriz_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDs_95252rpriz_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDs_95252rpriz_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDmakarna_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDmakarna_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDmakarna_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDmakarna_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDfantastik_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDfantastik_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDfantastik_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDfantastik_9595textObjects2.length = 0;
gdjs.evrenlerCode.GDgeri_9595butonObjects1.length = 0;
gdjs.evrenlerCode.GDgeri_9595butonObjects2.length = 0;
gdjs.evrenlerCode.GDgeri_9595textObjects1.length = 0;
gdjs.evrenlerCode.GDgeri_9595textObjects2.length = 0;


return;

}

gdjs['evrenlerCode'] = gdjs.evrenlerCode;
