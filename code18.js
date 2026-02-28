gdjs.oda_32inceleme2Code = {};
gdjs.oda_32inceleme2Code.localVariables = [];
gdjs.oda_32inceleme2Code.idToCallbackMap = new Map();
gdjs.oda_32inceleme2Code.GDarkaplanObjects1= [];
gdjs.oda_32inceleme2Code.GDarkaplanObjects2= [];
gdjs.oda_32inceleme2Code.GDmertObjects1= [];
gdjs.oda_32inceleme2Code.GDmertObjects2= [];
gdjs.oda_32inceleme2Code.GDs_95252edaObjects1= [];
gdjs.oda_32inceleme2Code.GDs_95252edaObjects2= [];
gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1= [];
gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects2= [];
gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1= [];
gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects2= [];
gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects1= [];
gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects2= [];
gdjs.oda_32inceleme2Code.GDayna_9595butonObjects1= [];
gdjs.oda_32inceleme2Code.GDayna_9595butonObjects2= [];
gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects1= [];
gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects2= [];
gdjs.oda_32inceleme2Code.GDkiyafetlerObjects1= [];
gdjs.oda_32inceleme2Code.GDkiyafetlerObjects2= [];
gdjs.oda_32inceleme2Code.GDkomodinObjects1= [];
gdjs.oda_32inceleme2Code.GDkomodinObjects2= [];
gdjs.oda_32inceleme2Code.GDbazaObjects1= [];
gdjs.oda_32inceleme2Code.GDbazaObjects2= [];
gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects1= [];
gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects2= [];
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595textObjects1= [];
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595textObjects2= [];
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects1= [];
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects2= [];
gdjs.oda_32inceleme2Code.GDsonraki_9595sahneye_9595ge_95231_9595textObjects1= [];
gdjs.oda_32inceleme2Code.GDsonraki_9595sahneye_9595ge_95231_9595textObjects2= [];
gdjs.oda_32inceleme2Code.GDyes_9595butonObjects1= [];
gdjs.oda_32inceleme2Code.GDyes_9595butonObjects2= [];
gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects1= [];
gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects2= [];
gdjs.oda_32inceleme2Code.GDyes_9595textObjects1= [];
gdjs.oda_32inceleme2Code.GDyes_9595textObjects2= [];
gdjs.oda_32inceleme2Code.GDhayir_9595textObjects1= [];
gdjs.oda_32inceleme2Code.GDhayir_9595textObjects2= [];
gdjs.oda_32inceleme2Code.GDpastaObjects1= [];
gdjs.oda_32inceleme2Code.GDpastaObjects2= [];
gdjs.oda_32inceleme2Code.GDNewSpriteObjects1= [];
gdjs.oda_32inceleme2Code.GDNewSpriteObjects2= [];
gdjs.oda_32inceleme2Code.GDNewSprite2Objects1= [];
gdjs.oda_32inceleme2Code.GDNewSprite2Objects2= [];


gdjs.oda_32inceleme2Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25514860);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "sonraki sahne? layer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("zeus_buton"), gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects1[k] = gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects1[i];
        ++k;
    }
}
gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25521844);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].setBBText("Çeşitli figürlerle ve eşyalarla dolu bir raf...\nHer eşyanın bir hikayesi var.\nBir tanesi hariç...\nHerhangi bir kolye.\nBelki bu da onun hikayesidir.\n\n(Zeus biblosunun zorla satın alındığına dair söylentiler var.)");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ayna_buton"), gdjs.oda_32inceleme2Code.GDayna_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32inceleme2Code.GDayna_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32inceleme2Code.GDayna_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32inceleme2Code.GDayna_9595butonObjects1[k] = gdjs.oda_32inceleme2Code.GDayna_9595butonObjects1[i];
        ++k;
    }
}
gdjs.oda_32inceleme2Code.GDayna_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25523764);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].setBBText("Despite everything it's still you");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("baza"), gdjs.oda_32inceleme2Code.GDbazaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32inceleme2Code.GDbazaObjects1.length;i<l;++i) {
    if ( gdjs.oda_32inceleme2Code.GDbazaObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32inceleme2Code.GDbazaObjects1[k] = gdjs.oda_32inceleme2Code.GDbazaObjects1[i];
        ++k;
    }
}
gdjs.oda_32inceleme2Code.GDbazaObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25525836);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].setBBText("nam nam ve ayipli şeyler :P\n\n(Yine de bazanın altını kontrol etmek isteyebilirsin)");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("komodin"), gdjs.oda_32inceleme2Code.GDkomodinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32inceleme2Code.GDkomodinObjects1.length;i<l;++i) {
    if ( gdjs.oda_32inceleme2Code.GDkomodinObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32inceleme2Code.GDkomodinObjects1[k] = gdjs.oda_32inceleme2Code.GDkomodinObjects1[i];
        ++k;
    }
}
gdjs.oda_32inceleme2Code.GDkomodinObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25527876);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].setBBText("Çeşitli renki saatler yanlış zamanlarda\nDünya haritası ve Dünya küresi, lego ve kuru kafa ile süslenmiş.\n\nKuru kafa ile mi süslenmiş?\n");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bilgisayar_masasi"), gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects1.length;i<l;++i) {
    if ( gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects1[k] = gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects1[i];
        ++k;
    }
}
gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25530020);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].setBBText("Aynı anda 2 bilgisayar bulunuyor.\nDemek ki mühendisler böyle masalardan spawn oluyor.\n");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("kiyafetler"), gdjs.oda_32inceleme2Code.GDkiyafetlerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32inceleme2Code.GDkiyafetlerObjects1.length;i<l;++i) {
    if ( gdjs.oda_32inceleme2Code.GDkiyafetlerObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32inceleme2Code.GDkiyafetlerObjects1[k] = gdjs.oda_32inceleme2Code.GDkiyafetlerObjects1[i];
        ++k;
    }
}
gdjs.oda_32inceleme2Code.GDkiyafetlerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25531796);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].setBBText("Genelde koyu tonlarda kıyafetler\n");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "eşyabekleme") >= 7;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25534244);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TinyLightGreyButton"), gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects1[k] = gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects1[i];
        ++k;
    }
}
gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25536244);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "sonraki sahne? layer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("yes_buton"), gdjs.oda_32inceleme2Code.GDyes_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32inceleme2Code.GDyes_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32inceleme2Code.GDyes_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32inceleme2Code.GDyes_9595butonObjects1[k] = gdjs.oda_32inceleme2Code.GDyes_9595butonObjects1[i];
        ++k;
    }
}
gdjs.oda_32inceleme2Code.GDyes_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25537548);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "evrenler", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hayir_buton"), gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects1[k] = gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects1[i];
        ++k;
    }
}
gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25538372);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.hideLayer(runtimeScene, "sonraki sahne? layer");
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.oda_32inceleme2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.oda_32inceleme2Code.GDarkaplanObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDarkaplanObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDmertObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDmertObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDs_95252edaObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDs_95252edaObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDayna_9595butonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDayna_9595butonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDkiyafetlerObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDkiyafetlerObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDkomodinObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDkomodinObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDbazaObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDbazaObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahneye_9595ge_95231_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahneye_9595ge_95231_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDyes_9595butonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDyes_9595butonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDyes_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDyes_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDhayir_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDhayir_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDpastaObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDpastaObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDNewSpriteObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDNewSpriteObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDNewSprite2Objects1.length = 0;
gdjs.oda_32inceleme2Code.GDNewSprite2Objects2.length = 0;

gdjs.oda_32inceleme2Code.eventsList0(runtimeScene);
gdjs.oda_32inceleme2Code.GDarkaplanObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDarkaplanObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDmertObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDmertObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDs_95252edaObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDs_95252edaObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDzeus_9595butonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDayna_9595butonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDayna_9595butonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDbilgisayar_9595masasiObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDkiyafetlerObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDkiyafetlerObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDkomodinObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDkomodinObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDbazaObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDbazaObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDTinyLightGreyButtonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahneye_9595ge_95231_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDsonraki_9595sahneye_9595ge_95231_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDyes_9595butonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDyes_9595butonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDhayir_9595butonObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDyes_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDyes_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDhayir_9595textObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDhayir_9595textObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDpastaObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDpastaObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDNewSpriteObjects1.length = 0;
gdjs.oda_32inceleme2Code.GDNewSpriteObjects2.length = 0;
gdjs.oda_32inceleme2Code.GDNewSprite2Objects1.length = 0;
gdjs.oda_32inceleme2Code.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['oda_32inceleme2Code'] = gdjs.oda_32inceleme2Code;
