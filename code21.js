gdjs.makarnaCode = {};
gdjs.makarnaCode.localVariables = [];
gdjs.makarnaCode.idToCallbackMap = new Map();
gdjs.makarnaCode.GDkettlesuObjects1= [];
gdjs.makarnaCode.GDkettlesuObjects2= [];
gdjs.makarnaCode.GDgiri_95351Objects1= [];
gdjs.makarnaCode.GDgiri_95351Objects2= [];
gdjs.makarnaCode.GDdiyalogObjects1= [];
gdjs.makarnaCode.GDdiyalogObjects2= [];
gdjs.makarnaCode.GDmert_9595Objects1= [];
gdjs.makarnaCode.GDmert_9595Objects2= [];
gdjs.makarnaCode.GDportreObjects1= [];
gdjs.makarnaCode.GDportreObjects2= [];
gdjs.makarnaCode.GDmakarna_9595yapObjects1= [];
gdjs.makarnaCode.GDmakarna_9595yapObjects2= [];
gdjs.makarnaCode.GDbende_9595butonObjects1= [];
gdjs.makarnaCode.GDbende_9595butonObjects2= [];
gdjs.makarnaCode.GDNewBBTextObjects1= [];
gdjs.makarnaCode.GDNewBBTextObjects2= [];
gdjs.makarnaCode.GDbende_9595textObjects1= [];
gdjs.makarnaCode.GDbende_9595textObjects2= [];
gdjs.makarnaCode.GDalevmetreObjects1= [];
gdjs.makarnaCode.GDalevmetreObjects2= [];
gdjs.makarnaCode.GDmakarnaObjects1= [];
gdjs.makarnaCode.GDmakarnaObjects2= [];
gdjs.makarnaCode.GDsaatObjects1= [];
gdjs.makarnaCode.GDsaatObjects2= [];
gdjs.makarnaCode.GDbisubardagiObjects1= [];
gdjs.makarnaCode.GDbisubardagiObjects2= [];
gdjs.makarnaCode.GDNewTextObjects1= [];
gdjs.makarnaCode.GDNewTextObjects2= [];
gdjs.makarnaCode.GDcikisObjects1= [];
gdjs.makarnaCode.GDcikisObjects2= [];
gdjs.makarnaCode.GDcikis_9595textObjects1= [];
gdjs.makarnaCode.GDcikis_9595textObjects2= [];


gdjs.makarnaCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "kettle");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "buton layer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "alevmetre layer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "makarna layer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "saat");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "bisubardagi layer");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(false);
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "çıkış butonu");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.isMouseInsideCanvas(runtimeScene);
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22120452);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "buton layer");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarnaCode.GDbende_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDbende_9595butonObjects1[k] = gdjs.makarnaCode.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDbende_9595butonObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24727804);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarnaCode.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarnaCode.GDmakarna_9595yapObjects1);
{for(var i = 0, len = gdjs.makarnaCode.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("İlk önce tencereye sıcak suyu koy.");
}
}
{for(var i = 0, len = gdjs.makarnaCode.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDbende_9595textObjects1[i].getBehavior("Text").setText("Sıcak su!");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24065108);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("kettlesu"), gdjs.makarnaCode.GDkettlesuObjects1);
{for(var i = 0, len = gdjs.makarnaCode.GDkettlesuObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDkettlesuObjects1[i].getBehavior("Animation").setAnimationName("kettle");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarnaCode.GDbende_9595butonObjects1);
gdjs.copyArray(runtimeScene.getObjects("kettlesu"), gdjs.makarnaCode.GDkettlesuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDkettlesuObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDkettlesuObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDkettlesuObjects1[k] = gdjs.makarnaCode.GDkettlesuObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDkettlesuObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDbende_9595butonObjects1[k] = gdjs.makarnaCode.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDbende_9595butonObjects1.length = k;
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23045004);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarnaCode.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarnaCode.GDmakarna_9595yapObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "kettle");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "alevmetre layer");
}
{for(var i = 0, len = gdjs.makarnaCode.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("Tamam şimdi sıra makarnada! Doğru miktarda makarna yapmak için makarnametreyi yeşilde durdur!");
}
}
{for(var i = 0, len = gdjs.makarnaCode.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDbende_9595textObjects1[i].getBehavior("Text").setText("Tamaaaamm");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setString("metre");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tamamsure");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarnaCode.GDbende_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDbende_9595butonObjects1[k] = gdjs.makarnaCode.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDbende_9595butonObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsString() == "metre");
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22640132);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarnaCode.GDbende_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "tamamsure") >= 1;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDbende_9595butonObjects1[k] = gdjs.makarnaCode.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDbende_9595butonObjects1.length = k;
}
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22486004);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("alevmetre"), gdjs.makarnaCode.GDalevmetreObjects1);
{for(var i = 0, len = gdjs.makarnaCode.GDalevmetreObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDalevmetreObjects1[i].getBehavior("Animation").setAnimationName("alevmetre");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(4);
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "buton layer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("alevmetre"), gdjs.makarnaCode.GDalevmetreObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDalevmetreObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDalevmetreObjects1[i].getAnimationFrame() == 6 ) {
        isConditionTrue_0 = true;
        gdjs.makarnaCode.GDalevmetreObjects1[k] = gdjs.makarnaCode.GDalevmetreObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDalevmetreObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22062228);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarnaCode.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarnaCode.GDmakarna_9595yapObjects1);
{for(var i = 0, len = gdjs.makarnaCode.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("Durdur!");
}
}
{for(var i = 0, len = gdjs.makarnaCode.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDbende_9595textObjects1[i].getBehavior("Text").setText(" ");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "buton layer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("alevmetre"), gdjs.makarnaCode.GDalevmetreObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDalevmetreObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDalevmetreObjects1[i].getAnimationFrame() >= 8 ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDalevmetreObjects1[k] = gdjs.makarnaCode.GDalevmetreObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDalevmetreObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDalevmetreObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDalevmetreObjects1[i].getAnimationFrame() < 22 ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDalevmetreObjects1[k] = gdjs.makarnaCode.GDalevmetreObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDalevmetreObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(21794540);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "buton layer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("alevmetre"), gdjs.makarnaCode.GDalevmetreObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDalevmetreObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDalevmetreObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDalevmetreObjects1[k] = gdjs.makarnaCode.GDalevmetreObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDalevmetreObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 4);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23910124);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarnaCode.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarnaCode.GDmakarna_9595yapObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "buton layer");
}
{for(var i = 0, len = gdjs.makarnaCode.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("Durdurabildin mi?");
}
}
{for(var i = 0, len = gdjs.makarnaCode.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDbende_9595textObjects1[i].getBehavior("Text").setText("..şey sanırım? evet??");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(5);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarnaCode.GDbende_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDbende_9595butonObjects1[k] = gdjs.makarnaCode.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDbende_9595butonObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24731084);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("makarna"), gdjs.makarnaCode.GDmakarnaObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "alevmetre layer");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "makarna layer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "buton layer");
}
{for(var i = 0, len = gdjs.makarnaCode.GDmakarnaObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDmakarnaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(6);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("makarna"), gdjs.makarnaCode.GDmakarnaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDmakarnaObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDmakarnaObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDmakarnaObjects1[k] = gdjs.makarnaCode.GDmakarnaObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDmakarnaObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25171748);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarnaCode.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarnaCode.GDmakarna_9595yapObjects1);
{for(var i = 0, len = gdjs.makarnaCode.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("Naptınn neden çok koydun T-T\nDurduramamış mıydın?");
}
}
{for(var i = 0, len = gdjs.makarnaCode.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDbende_9595textObjects1[i].getBehavior("Text").setText("(˵ ¬ᴗ¬˵) ");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "buton layer");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(7);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setString("subardagi");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarnaCode.GDbende_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDbende_9595butonObjects1[k] = gdjs.makarnaCode.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDbende_9595butonObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsString() == "subardagi");
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25547396);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarnaCode.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarnaCode.GDmakarna_9595yapObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "makarna layer");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "bisubardagi layer");
}
{for(var i = 0, len = gdjs.makarnaCode.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("birazcık fazla olmuş (╥﹏╥)");
}
}
{for(var i = 0, len = gdjs.makarnaCode.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDbende_9595textObjects1[i].getBehavior("Text").setText("Bi şey olmaz yenir 0.0");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "buton layer");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "çıkış butonu");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cikis"), gdjs.makarnaCode.GDcikisObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 7);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarnaCode.GDcikisObjects1.length;i<l;++i) {
    if ( gdjs.makarnaCode.GDcikisObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarnaCode.GDcikisObjects1[k] = gdjs.makarnaCode.GDcikisObjects1[i];
        ++k;
    }
}
gdjs.makarnaCode.GDcikisObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22863012);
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


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.makarnaCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs.makarnaCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.makarnaCode.GDNewTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))));
}
}
}

}


};

gdjs.makarnaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.makarnaCode.GDkettlesuObjects1.length = 0;
gdjs.makarnaCode.GDkettlesuObjects2.length = 0;
gdjs.makarnaCode.GDgiri_95351Objects1.length = 0;
gdjs.makarnaCode.GDgiri_95351Objects2.length = 0;
gdjs.makarnaCode.GDdiyalogObjects1.length = 0;
gdjs.makarnaCode.GDdiyalogObjects2.length = 0;
gdjs.makarnaCode.GDmert_9595Objects1.length = 0;
gdjs.makarnaCode.GDmert_9595Objects2.length = 0;
gdjs.makarnaCode.GDportreObjects1.length = 0;
gdjs.makarnaCode.GDportreObjects2.length = 0;
gdjs.makarnaCode.GDmakarna_9595yapObjects1.length = 0;
gdjs.makarnaCode.GDmakarna_9595yapObjects2.length = 0;
gdjs.makarnaCode.GDbende_9595butonObjects1.length = 0;
gdjs.makarnaCode.GDbende_9595butonObjects2.length = 0;
gdjs.makarnaCode.GDNewBBTextObjects1.length = 0;
gdjs.makarnaCode.GDNewBBTextObjects2.length = 0;
gdjs.makarnaCode.GDbende_9595textObjects1.length = 0;
gdjs.makarnaCode.GDbende_9595textObjects2.length = 0;
gdjs.makarnaCode.GDalevmetreObjects1.length = 0;
gdjs.makarnaCode.GDalevmetreObjects2.length = 0;
gdjs.makarnaCode.GDmakarnaObjects1.length = 0;
gdjs.makarnaCode.GDmakarnaObjects2.length = 0;
gdjs.makarnaCode.GDsaatObjects1.length = 0;
gdjs.makarnaCode.GDsaatObjects2.length = 0;
gdjs.makarnaCode.GDbisubardagiObjects1.length = 0;
gdjs.makarnaCode.GDbisubardagiObjects2.length = 0;
gdjs.makarnaCode.GDNewTextObjects1.length = 0;
gdjs.makarnaCode.GDNewTextObjects2.length = 0;
gdjs.makarnaCode.GDcikisObjects1.length = 0;
gdjs.makarnaCode.GDcikisObjects2.length = 0;
gdjs.makarnaCode.GDcikis_9595textObjects1.length = 0;
gdjs.makarnaCode.GDcikis_9595textObjects2.length = 0;

gdjs.makarnaCode.eventsList0(runtimeScene);
gdjs.makarnaCode.GDkettlesuObjects1.length = 0;
gdjs.makarnaCode.GDkettlesuObjects2.length = 0;
gdjs.makarnaCode.GDgiri_95351Objects1.length = 0;
gdjs.makarnaCode.GDgiri_95351Objects2.length = 0;
gdjs.makarnaCode.GDdiyalogObjects1.length = 0;
gdjs.makarnaCode.GDdiyalogObjects2.length = 0;
gdjs.makarnaCode.GDmert_9595Objects1.length = 0;
gdjs.makarnaCode.GDmert_9595Objects2.length = 0;
gdjs.makarnaCode.GDportreObjects1.length = 0;
gdjs.makarnaCode.GDportreObjects2.length = 0;
gdjs.makarnaCode.GDmakarna_9595yapObjects1.length = 0;
gdjs.makarnaCode.GDmakarna_9595yapObjects2.length = 0;
gdjs.makarnaCode.GDbende_9595butonObjects1.length = 0;
gdjs.makarnaCode.GDbende_9595butonObjects2.length = 0;
gdjs.makarnaCode.GDNewBBTextObjects1.length = 0;
gdjs.makarnaCode.GDNewBBTextObjects2.length = 0;
gdjs.makarnaCode.GDbende_9595textObjects1.length = 0;
gdjs.makarnaCode.GDbende_9595textObjects2.length = 0;
gdjs.makarnaCode.GDalevmetreObjects1.length = 0;
gdjs.makarnaCode.GDalevmetreObjects2.length = 0;
gdjs.makarnaCode.GDmakarnaObjects1.length = 0;
gdjs.makarnaCode.GDmakarnaObjects2.length = 0;
gdjs.makarnaCode.GDsaatObjects1.length = 0;
gdjs.makarnaCode.GDsaatObjects2.length = 0;
gdjs.makarnaCode.GDbisubardagiObjects1.length = 0;
gdjs.makarnaCode.GDbisubardagiObjects2.length = 0;
gdjs.makarnaCode.GDNewTextObjects1.length = 0;
gdjs.makarnaCode.GDNewTextObjects2.length = 0;
gdjs.makarnaCode.GDcikisObjects1.length = 0;
gdjs.makarnaCode.GDcikisObjects2.length = 0;
gdjs.makarnaCode.GDcikis_9595textObjects1.length = 0;
gdjs.makarnaCode.GDcikis_9595textObjects2.length = 0;


return;

}

gdjs['makarnaCode'] = gdjs.makarnaCode;
