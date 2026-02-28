gdjs.makarna2Code = {};
gdjs.makarna2Code.localVariables = [];
gdjs.makarna2Code.idToCallbackMap = new Map();
gdjs.makarna2Code.GDkettlesuObjects1= [];
gdjs.makarna2Code.GDkettlesuObjects2= [];
gdjs.makarna2Code.GDgiri_95351Objects1= [];
gdjs.makarna2Code.GDgiri_95351Objects2= [];
gdjs.makarna2Code.GDdiyalogObjects1= [];
gdjs.makarna2Code.GDdiyalogObjects2= [];
gdjs.makarna2Code.GDmert_9595Objects1= [];
gdjs.makarna2Code.GDmert_9595Objects2= [];
gdjs.makarna2Code.GDportreObjects1= [];
gdjs.makarna2Code.GDportreObjects2= [];
gdjs.makarna2Code.GDmakarna_9595yapObjects1= [];
gdjs.makarna2Code.GDmakarna_9595yapObjects2= [];
gdjs.makarna2Code.GDbende_9595butonObjects1= [];
gdjs.makarna2Code.GDbende_9595butonObjects2= [];
gdjs.makarna2Code.GDNewBBTextObjects1= [];
gdjs.makarna2Code.GDNewBBTextObjects2= [];
gdjs.makarna2Code.GDbende_9595textObjects1= [];
gdjs.makarna2Code.GDbende_9595textObjects2= [];
gdjs.makarna2Code.GDalevmetreObjects1= [];
gdjs.makarna2Code.GDalevmetreObjects2= [];
gdjs.makarna2Code.GDmakarnaObjects1= [];
gdjs.makarna2Code.GDmakarnaObjects2= [];
gdjs.makarna2Code.GDsaatObjects1= [];
gdjs.makarna2Code.GDsaatObjects2= [];
gdjs.makarna2Code.GDbisubardagiObjects1= [];
gdjs.makarna2Code.GDbisubardagiObjects2= [];
gdjs.makarna2Code.GDNewTextObjects1= [];
gdjs.makarna2Code.GDNewTextObjects2= [];
gdjs.makarna2Code.GDcikisObjects1= [];
gdjs.makarna2Code.GDcikisObjects2= [];
gdjs.makarna2Code.GDcikis_9595textObjects1= [];
gdjs.makarna2Code.GDcikis_9595textObjects2= [];


gdjs.makarna2Code.eventsList0 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24102172);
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

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarna2Code.GDbende_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDbende_9595butonObjects1[k] = gdjs.makarna2Code.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDbende_9595butonObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24233436);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarna2Code.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarna2Code.GDmakarna_9595yapObjects1);
{for(var i = 0, len = gdjs.makarna2Code.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("İlk önce tencereye sıcak suyu koy.");
}
}
{for(var i = 0, len = gdjs.makarna2Code.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDbende_9595textObjects1[i].getBehavior("Text").setText("Sıcak su!");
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24768060);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("kettlesu"), gdjs.makarna2Code.GDkettlesuObjects1);
{for(var i = 0, len = gdjs.makarna2Code.GDkettlesuObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDkettlesuObjects1[i].getBehavior("Animation").setAnimationName("kettle");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarna2Code.GDbende_9595butonObjects1);
gdjs.copyArray(runtimeScene.getObjects("kettlesu"), gdjs.makarna2Code.GDkettlesuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDkettlesuObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDkettlesuObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDkettlesuObjects1[k] = gdjs.makarna2Code.GDkettlesuObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDkettlesuObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDbende_9595butonObjects1[k] = gdjs.makarna2Code.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDbende_9595butonObjects1.length = k;
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24967484);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarna2Code.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarna2Code.GDmakarna_9595yapObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "kettle");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "alevmetre layer");
}
{for(var i = 0, len = gdjs.makarna2Code.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("Tamam şimdi sıra makarnada! Doğru miktarda makarna yapmak için makarnametreyi yeşilde durdur!");
}
}
{for(var i = 0, len = gdjs.makarna2Code.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDbende_9595textObjects1[i].getBehavior("Text").setText("Tamaaaamm");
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

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarna2Code.GDbende_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDbende_9595butonObjects1[k] = gdjs.makarna2Code.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDbende_9595butonObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsString() == "metre");
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25126204);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarna2Code.GDbende_9595butonObjects1);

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
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDbende_9595butonObjects1[k] = gdjs.makarna2Code.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDbende_9595butonObjects1.length = k;
}
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25241988);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("alevmetre"), gdjs.makarna2Code.GDalevmetreObjects1);
{for(var i = 0, len = gdjs.makarna2Code.GDalevmetreObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDalevmetreObjects1[i].getBehavior("Animation").setAnimationName("alevmetre");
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

gdjs.copyArray(runtimeScene.getObjects("alevmetre"), gdjs.makarna2Code.GDalevmetreObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDalevmetreObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDalevmetreObjects1[i].getAnimationFrame() == 6 ) {
        isConditionTrue_0 = true;
        gdjs.makarna2Code.GDalevmetreObjects1[k] = gdjs.makarna2Code.GDalevmetreObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDalevmetreObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25289004);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarna2Code.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarna2Code.GDmakarna_9595yapObjects1);
{for(var i = 0, len = gdjs.makarna2Code.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("Durdur!");
}
}
{for(var i = 0, len = gdjs.makarna2Code.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDbende_9595textObjects1[i].getBehavior("Text").setText(" ");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "buton layer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("alevmetre"), gdjs.makarna2Code.GDalevmetreObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDalevmetreObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDalevmetreObjects1[i].getAnimationFrame() >= 8 ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDalevmetreObjects1[k] = gdjs.makarna2Code.GDalevmetreObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDalevmetreObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDalevmetreObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDalevmetreObjects1[i].getAnimationFrame() < 22 ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDalevmetreObjects1[k] = gdjs.makarna2Code.GDalevmetreObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDalevmetreObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25385636);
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

gdjs.copyArray(runtimeScene.getObjects("alevmetre"), gdjs.makarna2Code.GDalevmetreObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDalevmetreObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDalevmetreObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDalevmetreObjects1[k] = gdjs.makarna2Code.GDalevmetreObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDalevmetreObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 4);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25455588);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarna2Code.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarna2Code.GDmakarna_9595yapObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "buton layer");
}
{for(var i = 0, len = gdjs.makarna2Code.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("Durdurabildin mi?");
}
}
{for(var i = 0, len = gdjs.makarna2Code.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDbende_9595textObjects1[i].getBehavior("Text").setText("..şey sanırım? evet??");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(5);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarna2Code.GDbende_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDbende_9595butonObjects1[k] = gdjs.makarna2Code.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDbende_9595butonObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24045132);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("makarna"), gdjs.makarna2Code.GDmakarnaObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "alevmetre layer");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "makarna layer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "buton layer");
}
{for(var i = 0, len = gdjs.makarna2Code.GDmakarnaObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDmakarnaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(6);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("makarna"), gdjs.makarna2Code.GDmakarnaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDmakarnaObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDmakarnaObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDmakarnaObjects1[k] = gdjs.makarna2Code.GDmakarnaObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDmakarnaObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22726092);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarna2Code.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarna2Code.GDmakarna_9595yapObjects1);
{for(var i = 0, len = gdjs.makarna2Code.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("Naptınn neden çok koydun T-T\nDurduramamış mıydın?");
}
}
{for(var i = 0, len = gdjs.makarna2Code.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDbende_9595textObjects1[i].getBehavior("Text").setText("(˵ ¬ᴗ¬˵) ");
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

gdjs.copyArray(runtimeScene.getObjects("bende_buton"), gdjs.makarna2Code.GDbende_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDbende_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDbende_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDbende_9595butonObjects1[k] = gdjs.makarna2Code.GDbende_9595butonObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDbende_9595butonObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsString() == "subardagi");
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24172724);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("bende_text"), gdjs.makarna2Code.GDbende_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("makarna_yap"), gdjs.makarna2Code.GDmakarna_9595yapObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "makarna layer");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "bisubardagi layer");
}
{for(var i = 0, len = gdjs.makarna2Code.GDmakarna_9595yapObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDmakarna_9595yapObjects1[i].getBehavior("Text").setText("birazcık fazla olmuş (╥﹏╥)");
}
}
{for(var i = 0, len = gdjs.makarna2Code.GDbende_9595textObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDbende_9595textObjects1[i].getBehavior("Text").setText("Bi şey olmaz yenir 0.0");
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

gdjs.copyArray(runtimeScene.getObjects("cikis"), gdjs.makarna2Code.GDcikisObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 7);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.makarna2Code.GDcikisObjects1.length;i<l;++i) {
    if ( gdjs.makarna2Code.GDcikisObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.makarna2Code.GDcikisObjects1[k] = gdjs.makarna2Code.GDcikisObjects1[i];
        ++k;
    }
}
gdjs.makarna2Code.GDcikisObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25491084);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "evrenler", false);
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
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.makarna2Code.GDNewTextObjects1);
{for(var i = 0, len = gdjs.makarna2Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.makarna2Code.GDNewTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))));
}
}
}

}


};

gdjs.makarna2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.makarna2Code.GDkettlesuObjects1.length = 0;
gdjs.makarna2Code.GDkettlesuObjects2.length = 0;
gdjs.makarna2Code.GDgiri_95351Objects1.length = 0;
gdjs.makarna2Code.GDgiri_95351Objects2.length = 0;
gdjs.makarna2Code.GDdiyalogObjects1.length = 0;
gdjs.makarna2Code.GDdiyalogObjects2.length = 0;
gdjs.makarna2Code.GDmert_9595Objects1.length = 0;
gdjs.makarna2Code.GDmert_9595Objects2.length = 0;
gdjs.makarna2Code.GDportreObjects1.length = 0;
gdjs.makarna2Code.GDportreObjects2.length = 0;
gdjs.makarna2Code.GDmakarna_9595yapObjects1.length = 0;
gdjs.makarna2Code.GDmakarna_9595yapObjects2.length = 0;
gdjs.makarna2Code.GDbende_9595butonObjects1.length = 0;
gdjs.makarna2Code.GDbende_9595butonObjects2.length = 0;
gdjs.makarna2Code.GDNewBBTextObjects1.length = 0;
gdjs.makarna2Code.GDNewBBTextObjects2.length = 0;
gdjs.makarna2Code.GDbende_9595textObjects1.length = 0;
gdjs.makarna2Code.GDbende_9595textObjects2.length = 0;
gdjs.makarna2Code.GDalevmetreObjects1.length = 0;
gdjs.makarna2Code.GDalevmetreObjects2.length = 0;
gdjs.makarna2Code.GDmakarnaObjects1.length = 0;
gdjs.makarna2Code.GDmakarnaObjects2.length = 0;
gdjs.makarna2Code.GDsaatObjects1.length = 0;
gdjs.makarna2Code.GDsaatObjects2.length = 0;
gdjs.makarna2Code.GDbisubardagiObjects1.length = 0;
gdjs.makarna2Code.GDbisubardagiObjects2.length = 0;
gdjs.makarna2Code.GDNewTextObjects1.length = 0;
gdjs.makarna2Code.GDNewTextObjects2.length = 0;
gdjs.makarna2Code.GDcikisObjects1.length = 0;
gdjs.makarna2Code.GDcikisObjects2.length = 0;
gdjs.makarna2Code.GDcikis_9595textObjects1.length = 0;
gdjs.makarna2Code.GDcikis_9595textObjects2.length = 0;

gdjs.makarna2Code.eventsList0(runtimeScene);
gdjs.makarna2Code.GDkettlesuObjects1.length = 0;
gdjs.makarna2Code.GDkettlesuObjects2.length = 0;
gdjs.makarna2Code.GDgiri_95351Objects1.length = 0;
gdjs.makarna2Code.GDgiri_95351Objects2.length = 0;
gdjs.makarna2Code.GDdiyalogObjects1.length = 0;
gdjs.makarna2Code.GDdiyalogObjects2.length = 0;
gdjs.makarna2Code.GDmert_9595Objects1.length = 0;
gdjs.makarna2Code.GDmert_9595Objects2.length = 0;
gdjs.makarna2Code.GDportreObjects1.length = 0;
gdjs.makarna2Code.GDportreObjects2.length = 0;
gdjs.makarna2Code.GDmakarna_9595yapObjects1.length = 0;
gdjs.makarna2Code.GDmakarna_9595yapObjects2.length = 0;
gdjs.makarna2Code.GDbende_9595butonObjects1.length = 0;
gdjs.makarna2Code.GDbende_9595butonObjects2.length = 0;
gdjs.makarna2Code.GDNewBBTextObjects1.length = 0;
gdjs.makarna2Code.GDNewBBTextObjects2.length = 0;
gdjs.makarna2Code.GDbende_9595textObjects1.length = 0;
gdjs.makarna2Code.GDbende_9595textObjects2.length = 0;
gdjs.makarna2Code.GDalevmetreObjects1.length = 0;
gdjs.makarna2Code.GDalevmetreObjects2.length = 0;
gdjs.makarna2Code.GDmakarnaObjects1.length = 0;
gdjs.makarna2Code.GDmakarnaObjects2.length = 0;
gdjs.makarna2Code.GDsaatObjects1.length = 0;
gdjs.makarna2Code.GDsaatObjects2.length = 0;
gdjs.makarna2Code.GDbisubardagiObjects1.length = 0;
gdjs.makarna2Code.GDbisubardagiObjects2.length = 0;
gdjs.makarna2Code.GDNewTextObjects1.length = 0;
gdjs.makarna2Code.GDNewTextObjects2.length = 0;
gdjs.makarna2Code.GDcikisObjects1.length = 0;
gdjs.makarna2Code.GDcikisObjects2.length = 0;
gdjs.makarna2Code.GDcikis_9595textObjects1.length = 0;
gdjs.makarna2Code.GDcikis_9595textObjects2.length = 0;


return;

}

gdjs['makarna2Code'] = gdjs.makarna2Code;
