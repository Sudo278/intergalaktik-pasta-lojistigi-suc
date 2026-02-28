gdjs.oda_32incelemeCode = {};
gdjs.oda_32incelemeCode.localVariables = [];
gdjs.oda_32incelemeCode.idToCallbackMap = new Map();
gdjs.oda_32incelemeCode.GDarkaplanObjects1= [];
gdjs.oda_32incelemeCode.GDarkaplanObjects2= [];
gdjs.oda_32incelemeCode.GDmertObjects1= [];
gdjs.oda_32incelemeCode.GDmertObjects2= [];
gdjs.oda_32incelemeCode.GDs_95252edaObjects1= [];
gdjs.oda_32incelemeCode.GDs_95252edaObjects2= [];
gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1= [];
gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects2= [];
gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1= [];
gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects2= [];
gdjs.oda_32incelemeCode.GDzeus_9595butonObjects1= [];
gdjs.oda_32incelemeCode.GDzeus_9595butonObjects2= [];
gdjs.oda_32incelemeCode.GDayna_9595butonObjects1= [];
gdjs.oda_32incelemeCode.GDayna_9595butonObjects2= [];
gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects1= [];
gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects2= [];
gdjs.oda_32incelemeCode.GDkiyafetlerObjects1= [];
gdjs.oda_32incelemeCode.GDkiyafetlerObjects2= [];
gdjs.oda_32incelemeCode.GDkomodinObjects1= [];
gdjs.oda_32incelemeCode.GDkomodinObjects2= [];
gdjs.oda_32incelemeCode.GDbazaObjects1= [];
gdjs.oda_32incelemeCode.GDbazaObjects2= [];
gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects1= [];
gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects2= [];
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595textObjects1= [];
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595textObjects2= [];
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects1= [];
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects2= [];
gdjs.oda_32incelemeCode.GDsonraki_9595sahneye_9595ge_95231_9595textObjects1= [];
gdjs.oda_32incelemeCode.GDsonraki_9595sahneye_9595ge_95231_9595textObjects2= [];
gdjs.oda_32incelemeCode.GDyes_9595butonObjects1= [];
gdjs.oda_32incelemeCode.GDyes_9595butonObjects2= [];
gdjs.oda_32incelemeCode.GDhayir_9595butonObjects1= [];
gdjs.oda_32incelemeCode.GDhayir_9595butonObjects2= [];
gdjs.oda_32incelemeCode.GDyes_9595textObjects1= [];
gdjs.oda_32incelemeCode.GDyes_9595textObjects2= [];
gdjs.oda_32incelemeCode.GDhayir_9595textObjects1= [];
gdjs.oda_32incelemeCode.GDhayir_9595textObjects2= [];
gdjs.oda_32incelemeCode.GDpastaObjects1= [];
gdjs.oda_32incelemeCode.GDpastaObjects2= [];
gdjs.oda_32incelemeCode.GDNewSpriteObjects1= [];
gdjs.oda_32incelemeCode.GDNewSpriteObjects2= [];
gdjs.oda_32incelemeCode.GDNewSprite2Objects1= [];
gdjs.oda_32incelemeCode.GDNewSprite2Objects2= [];


gdjs.oda_32incelemeCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23900356);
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

gdjs.copyArray(runtimeScene.getObjects("zeus_buton"), gdjs.oda_32incelemeCode.GDzeus_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32incelemeCode.GDzeus_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32incelemeCode.GDzeus_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32incelemeCode.GDzeus_9595butonObjects1[k] = gdjs.oda_32incelemeCode.GDzeus_9595butonObjects1[i];
        ++k;
    }
}
gdjs.oda_32incelemeCode.GDzeus_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25428700);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].setBBText("Çeşitli figürlerle ve eşyalarla dolu bir raf...\nHer eşyanın bir hikayesi var.\nBir tanesi hariç...\nHerhangi bir kolye.\nBelki bu da onun hikayesidir.\n\n(Zeus biblosunun zorla satın alındığına dair söylentiler var.)");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ayna_buton"), gdjs.oda_32incelemeCode.GDayna_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32incelemeCode.GDayna_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32incelemeCode.GDayna_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32incelemeCode.GDayna_9595butonObjects1[k] = gdjs.oda_32incelemeCode.GDayna_9595butonObjects1[i];
        ++k;
    }
}
gdjs.oda_32incelemeCode.GDayna_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25430764);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].setBBText("Despite everything it's still you");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("baza"), gdjs.oda_32incelemeCode.GDbazaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32incelemeCode.GDbazaObjects1.length;i<l;++i) {
    if ( gdjs.oda_32incelemeCode.GDbazaObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32incelemeCode.GDbazaObjects1[k] = gdjs.oda_32incelemeCode.GDbazaObjects1[i];
        ++k;
    }
}
gdjs.oda_32incelemeCode.GDbazaObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25432836);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].setBBText("nam nam ve ayipli şeyler :P\n\n(Yine de bazanın altını kontrol etmek isteyebilirsin)");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("komodin"), gdjs.oda_32incelemeCode.GDkomodinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32incelemeCode.GDkomodinObjects1.length;i<l;++i) {
    if ( gdjs.oda_32incelemeCode.GDkomodinObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32incelemeCode.GDkomodinObjects1[k] = gdjs.oda_32incelemeCode.GDkomodinObjects1[i];
        ++k;
    }
}
gdjs.oda_32incelemeCode.GDkomodinObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25434876);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].setBBText("Çeşitli renki saatler yanlış zamanlarda\nDünya haritası ve Dünya küresi, lego ve kuru kafa ile süslenmiş.\n\nKuru kafa ile mi süslenmiş?\n");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bilgisayar_masasi"), gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects1.length;i<l;++i) {
    if ( gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects1[k] = gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects1[i];
        ++k;
    }
}
gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25437020);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].setBBText("Aynı anda 2 bilgisayar bulunuyor.\nDemek ki mühendisler böyle masalardan spawn oluyor.\n");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("kiyafetler"), gdjs.oda_32incelemeCode.GDkiyafetlerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32incelemeCode.GDkiyafetlerObjects1.length;i<l;++i) {
    if ( gdjs.oda_32incelemeCode.GDkiyafetlerObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32incelemeCode.GDkiyafetlerObjects1[k] = gdjs.oda_32incelemeCode.GDkiyafetlerObjects1[i];
        ++k;
    }
}
gdjs.oda_32incelemeCode.GDkiyafetlerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25438796);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].setBBText("Genelde koyu tonlarda kıyafetler\n");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].hide(false);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25441244);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "eşyabekleme");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TinyLightGreyButton"), gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects1[k] = gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects1[i];
        ++k;
    }
}
gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25443244);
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

gdjs.copyArray(runtimeScene.getObjects("yes_buton"), gdjs.oda_32incelemeCode.GDyes_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32incelemeCode.GDyes_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32incelemeCode.GDyes_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32incelemeCode.GDyes_9595butonObjects1[k] = gdjs.oda_32incelemeCode.GDyes_9595butonObjects1[i];
        ++k;
    }
}
gdjs.oda_32incelemeCode.GDyes_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25444684);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "İsimsiz sahne", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hayir_buton"), gdjs.oda_32incelemeCode.GDhayir_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.oda_32incelemeCode.GDhayir_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.oda_32incelemeCode.GDhayir_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.oda_32incelemeCode.GDhayir_9595butonObjects1[k] = gdjs.oda_32incelemeCode.GDhayir_9595butonObjects1[i];
        ++k;
    }
}
gdjs.oda_32incelemeCode.GDhayir_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25445820);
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

gdjs.oda_32incelemeCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.oda_32incelemeCode.GDarkaplanObjects1.length = 0;
gdjs.oda_32incelemeCode.GDarkaplanObjects2.length = 0;
gdjs.oda_32incelemeCode.GDmertObjects1.length = 0;
gdjs.oda_32incelemeCode.GDmertObjects2.length = 0;
gdjs.oda_32incelemeCode.GDs_95252edaObjects1.length = 0;
gdjs.oda_32incelemeCode.GDs_95252edaObjects2.length = 0;
gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1.length = 0;
gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects2.length = 0;
gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDzeus_9595butonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDzeus_9595butonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDayna_9595butonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDayna_9595butonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects1.length = 0;
gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects2.length = 0;
gdjs.oda_32incelemeCode.GDkiyafetlerObjects1.length = 0;
gdjs.oda_32incelemeCode.GDkiyafetlerObjects2.length = 0;
gdjs.oda_32incelemeCode.GDkomodinObjects1.length = 0;
gdjs.oda_32incelemeCode.GDkomodinObjects2.length = 0;
gdjs.oda_32incelemeCode.GDbazaObjects1.length = 0;
gdjs.oda_32incelemeCode.GDbazaObjects2.length = 0;
gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects1.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects2.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahneye_9595ge_95231_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahneye_9595ge_95231_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDyes_9595butonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDyes_9595butonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDhayir_9595butonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDhayir_9595butonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDyes_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDyes_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDhayir_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDhayir_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDpastaObjects1.length = 0;
gdjs.oda_32incelemeCode.GDpastaObjects2.length = 0;
gdjs.oda_32incelemeCode.GDNewSpriteObjects1.length = 0;
gdjs.oda_32incelemeCode.GDNewSpriteObjects2.length = 0;
gdjs.oda_32incelemeCode.GDNewSprite2Objects1.length = 0;
gdjs.oda_32incelemeCode.GDNewSprite2Objects2.length = 0;

gdjs.oda_32incelemeCode.eventsList0(runtimeScene);
gdjs.oda_32incelemeCode.GDarkaplanObjects1.length = 0;
gdjs.oda_32incelemeCode.GDarkaplanObjects2.length = 0;
gdjs.oda_32incelemeCode.GDmertObjects1.length = 0;
gdjs.oda_32incelemeCode.GDmertObjects2.length = 0;
gdjs.oda_32incelemeCode.GDs_95252edaObjects1.length = 0;
gdjs.oda_32incelemeCode.GDs_95252edaObjects2.length = 0;
gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects1.length = 0;
gdjs.oda_32incelemeCode.GDdialogue_9595boxObjects2.length = 0;
gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDzeus_9595butonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDzeus_9595butonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDayna_9595butonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDayna_9595butonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects1.length = 0;
gdjs.oda_32incelemeCode.GDbilgisayar_9595masasiObjects2.length = 0;
gdjs.oda_32incelemeCode.GDkiyafetlerObjects1.length = 0;
gdjs.oda_32incelemeCode.GDkiyafetlerObjects2.length = 0;
gdjs.oda_32incelemeCode.GDkomodinObjects1.length = 0;
gdjs.oda_32incelemeCode.GDkomodinObjects2.length = 0;
gdjs.oda_32incelemeCode.GDbazaObjects1.length = 0;
gdjs.oda_32incelemeCode.GDbazaObjects2.length = 0;
gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDTinyLightGreyButtonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects1.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahne_9595emin_9595misin_9595kutuObjects2.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahneye_9595ge_95231_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDsonraki_9595sahneye_9595ge_95231_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDyes_9595butonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDyes_9595butonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDhayir_9595butonObjects1.length = 0;
gdjs.oda_32incelemeCode.GDhayir_9595butonObjects2.length = 0;
gdjs.oda_32incelemeCode.GDyes_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDyes_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDhayir_9595textObjects1.length = 0;
gdjs.oda_32incelemeCode.GDhayir_9595textObjects2.length = 0;
gdjs.oda_32incelemeCode.GDpastaObjects1.length = 0;
gdjs.oda_32incelemeCode.GDpastaObjects2.length = 0;
gdjs.oda_32incelemeCode.GDNewSpriteObjects1.length = 0;
gdjs.oda_32incelemeCode.GDNewSpriteObjects2.length = 0;
gdjs.oda_32incelemeCode.GDNewSprite2Objects1.length = 0;
gdjs.oda_32incelemeCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['oda_32incelemeCode'] = gdjs.oda_32incelemeCode;
