gdjs.orman_32oyunCode = {};
gdjs.orman_32oyunCode.localVariables = [];
gdjs.orman_32oyunCode.idToCallbackMap = new Map();
gdjs.orman_32oyunCode.GDarkaplanObjects1= [];
gdjs.orman_32oyunCode.GDarkaplanObjects2= [];
gdjs.orman_32oyunCode.GDsepetObjects1= [];
gdjs.orman_32oyunCode.GDsepetObjects2= [];
gdjs.orman_32oyunCode.GDberryObjects1= [];
gdjs.orman_32oyunCode.GDberryObjects2= [];
gdjs.orman_32oyunCode.GDtoplananObjects1= [];
gdjs.orman_32oyunCode.GDtoplananObjects2= [];
gdjs.orman_32oyunCode.GDbitis_9595butonObjects1= [];
gdjs.orman_32oyunCode.GDbitis_9595butonObjects2= [];
gdjs.orman_32oyunCode.GDbitis_9595textObjects1= [];
gdjs.orman_32oyunCode.GDbitis_9595textObjects2= [];
gdjs.orman_32oyunCode.GDs_95252reObjects1= [];
gdjs.orman_32oyunCode.GDs_95252reObjects2= [];
gdjs.orman_32oyunCode.GDloser1Objects1= [];
gdjs.orman_32oyunCode.GDloser1Objects2= [];
gdjs.orman_32oyunCode.GDclownObjects1= [];
gdjs.orman_32oyunCode.GDclownObjects2= [];
gdjs.orman_32oyunCode.GDloser2Objects1= [];
gdjs.orman_32oyunCode.GDloser2Objects2= [];
gdjs.orman_32oyunCode.GDwinner1Objects1= [];
gdjs.orman_32oyunCode.GDwinner1Objects2= [];
gdjs.orman_32oyunCode.GDwinner2Objects1= [];
gdjs.orman_32oyunCode.GDwinner2Objects2= [];
gdjs.orman_32oyunCode.GDwinner3Objects1= [];
gdjs.orman_32oyunCode.GDwinner3Objects2= [];


gdjs.orman_32oyunCode.mapOfGDgdjs_9546orman_959532oyunCode_9546GDberryObjects1Objects = Hashtable.newFrom({"berry": gdjs.orman_32oyunCode.GDberryObjects1});
gdjs.orman_32oyunCode.mapOfGDgdjs_9546orman_959532oyunCode_9546GDsepetObjects1Objects = Hashtable.newFrom({"sepet": gdjs.orman_32oyunCode.GDsepetObjects1});
gdjs.orman_32oyunCode.mapOfGDgdjs_9546orman_959532oyunCode_9546GDberryObjects1Objects = Hashtable.newFrom({"berry": gdjs.orman_32oyunCode.GDberryObjects1});
gdjs.orman_32oyunCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "meyveler");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "buton");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "süre");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "loser");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "winner");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "meyveler") >= 1;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24547044);
}
}
if (isConditionTrue_0) {
gdjs.orman_32oyunCode.GDberryObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.orman_32oyunCode.mapOfGDgdjs_9546orman_959532oyunCode_9546GDberryObjects1Objects, gdjs.randomInRange(50, 800), gdjs.randomInRange(0, 624), "");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "meyveler");
}
{for(var i = 0, len = gdjs.orman_32oyunCode.GDberryObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDberryObjects1[i].getBehavior("TopDownMovement").setXVelocity(0);
}
}
{for(var i = 0, len = gdjs.orman_32oyunCode.GDberryObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDberryObjects1[i].getBehavior("TopDownMovement").setYVelocity(100);
}
}
{for(var i = 0, len = gdjs.orman_32oyunCode.GDberryObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDberryObjects1[i].getBehavior("TopDownMovement").setAcceleration(50);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("berry"), gdjs.orman_32oyunCode.GDberryObjects1);
gdjs.copyArray(runtimeScene.getObjects("sepet"), gdjs.orman_32oyunCode.GDsepetObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.orman_32oyunCode.mapOfGDgdjs_9546orman_959532oyunCode_9546GDsepetObjects1Objects, gdjs.orman_32oyunCode.mapOfGDgdjs_9546orman_959532oyunCode_9546GDberryObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24543204);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.orman_32oyunCode.GDberryObjects1 */
gdjs.copyArray(runtimeScene.getObjects("toplanan"), gdjs.orman_32oyunCode.GDtoplananObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.orman_32oyunCode.GDberryObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDberryObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.orman_32oyunCode.GDtoplananObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDtoplananObjects1[i].getBehavior("Text").setText("Toplanan: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "süre") <= 25;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24073116);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süre"), gdjs.orman_32oyunCode.GDs_95252reObjects1);
gdjs.copyArray(runtimeScene.getObjects("toplanan"), gdjs.orman_32oyunCode.GDtoplananObjects1);
{for(var i = 0, len = gdjs.orman_32oyunCode.GDtoplananObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDtoplananObjects1[i].getBehavior("Text").setText("Tebrikler!!");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(20);
}
{gdjs.evtTools.runtimeScene.removeTimer(runtimeScene, "meyveler");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "buton");
}
{gdjs.evtTools.runtimeScene.pauseTimer(runtimeScene, "süre");
}
{gdjs.evtTools.runtimeScene.removeTimer(runtimeScene, "süre");
}
{for(var i = 0, len = gdjs.orman_32oyunCode.GDs_95252reObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDs_95252reObjects1[i].hide();
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "winner");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "süre") >= 25;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() < 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.camera.layerIsVisible(runtimeScene, "buton"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24337372);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("berry"), gdjs.orman_32oyunCode.GDberryObjects1);
gdjs.copyArray(runtimeScene.getObjects("bitis_text"), gdjs.orman_32oyunCode.GDbitis_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("süre"), gdjs.orman_32oyunCode.GDs_95252reObjects1);
gdjs.copyArray(runtimeScene.getObjects("toplanan"), gdjs.orman_32oyunCode.GDtoplananObjects1);
{for(var i = 0, len = gdjs.orman_32oyunCode.GDtoplananObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDtoplananObjects1[i].getBehavior("Text").setText("Başaramadın...");
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "buton");
}
{for(var i = 0, len = gdjs.orman_32oyunCode.GDbitis_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDbitis_9595textObjects1[i].getBehavior("Text").setText("Yeniden Dene >");
}
}
{gdjs.evtTools.runtimeScene.removeTimer(runtimeScene, "meyveler");
}
{for(var i = 0, len = gdjs.orman_32oyunCode.GDberryObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDberryObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.removeTimer(runtimeScene, "süre");
}
{gdjs.evtTools.runtimeScene.pauseTimer(runtimeScene, "süre");
}
{gdjs.evtTools.runtimeScene.pauseTimer(runtimeScene, "meyveler");
}
{for(var i = 0, len = gdjs.orman_32oyunCode.GDs_95252reObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDs_95252reObjects1[i].hide();
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "loser");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bitis_buton"), gdjs.orman_32oyunCode.GDbitis_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() < 20);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.orman_32oyunCode.GDbitis_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.orman_32oyunCode.GDbitis_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.orman_32oyunCode.GDbitis_9595butonObjects1[k] = gdjs.orman_32oyunCode.GDbitis_9595butonObjects1[i];
        ++k;
    }
}
gdjs.orman_32oyunCode.GDbitis_9595butonObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25121444);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "orman oyun", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bitis_buton"), gdjs.orman_32oyunCode.GDbitis_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 20);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.orman_32oyunCode.GDbitis_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.orman_32oyunCode.GDbitis_9595butonObjects1[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.orman_32oyunCode.GDbitis_9595butonObjects1[k] = gdjs.orman_32oyunCode.GDbitis_9595butonObjects1[i];
        ++k;
    }
}
gdjs.orman_32oyunCode.GDbitis_9595butonObjects1.length = k;
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25190308);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "orman son monolog", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("süre"), gdjs.orman_32oyunCode.GDs_95252reObjects1);
{for(var i = 0, len = gdjs.orman_32oyunCode.GDs_95252reObjects1.length ;i < len;++i) {
    gdjs.orman_32oyunCode.GDs_95252reObjects1[i].getBehavior("Text").setText("Süre: " + gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.orman_32oyunCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.orman_32oyunCode.GDarkaplanObjects1.length = 0;
gdjs.orman_32oyunCode.GDarkaplanObjects2.length = 0;
gdjs.orman_32oyunCode.GDsepetObjects1.length = 0;
gdjs.orman_32oyunCode.GDsepetObjects2.length = 0;
gdjs.orman_32oyunCode.GDberryObjects1.length = 0;
gdjs.orman_32oyunCode.GDberryObjects2.length = 0;
gdjs.orman_32oyunCode.GDtoplananObjects1.length = 0;
gdjs.orman_32oyunCode.GDtoplananObjects2.length = 0;
gdjs.orman_32oyunCode.GDbitis_9595butonObjects1.length = 0;
gdjs.orman_32oyunCode.GDbitis_9595butonObjects2.length = 0;
gdjs.orman_32oyunCode.GDbitis_9595textObjects1.length = 0;
gdjs.orman_32oyunCode.GDbitis_9595textObjects2.length = 0;
gdjs.orman_32oyunCode.GDs_95252reObjects1.length = 0;
gdjs.orman_32oyunCode.GDs_95252reObjects2.length = 0;
gdjs.orman_32oyunCode.GDloser1Objects1.length = 0;
gdjs.orman_32oyunCode.GDloser1Objects2.length = 0;
gdjs.orman_32oyunCode.GDclownObjects1.length = 0;
gdjs.orman_32oyunCode.GDclownObjects2.length = 0;
gdjs.orman_32oyunCode.GDloser2Objects1.length = 0;
gdjs.orman_32oyunCode.GDloser2Objects2.length = 0;
gdjs.orman_32oyunCode.GDwinner1Objects1.length = 0;
gdjs.orman_32oyunCode.GDwinner1Objects2.length = 0;
gdjs.orman_32oyunCode.GDwinner2Objects1.length = 0;
gdjs.orman_32oyunCode.GDwinner2Objects2.length = 0;
gdjs.orman_32oyunCode.GDwinner3Objects1.length = 0;
gdjs.orman_32oyunCode.GDwinner3Objects2.length = 0;

gdjs.orman_32oyunCode.eventsList0(runtimeScene);
gdjs.orman_32oyunCode.GDarkaplanObjects1.length = 0;
gdjs.orman_32oyunCode.GDarkaplanObjects2.length = 0;
gdjs.orman_32oyunCode.GDsepetObjects1.length = 0;
gdjs.orman_32oyunCode.GDsepetObjects2.length = 0;
gdjs.orman_32oyunCode.GDberryObjects1.length = 0;
gdjs.orman_32oyunCode.GDberryObjects2.length = 0;
gdjs.orman_32oyunCode.GDtoplananObjects1.length = 0;
gdjs.orman_32oyunCode.GDtoplananObjects2.length = 0;
gdjs.orman_32oyunCode.GDbitis_9595butonObjects1.length = 0;
gdjs.orman_32oyunCode.GDbitis_9595butonObjects2.length = 0;
gdjs.orman_32oyunCode.GDbitis_9595textObjects1.length = 0;
gdjs.orman_32oyunCode.GDbitis_9595textObjects2.length = 0;
gdjs.orman_32oyunCode.GDs_95252reObjects1.length = 0;
gdjs.orman_32oyunCode.GDs_95252reObjects2.length = 0;
gdjs.orman_32oyunCode.GDloser1Objects1.length = 0;
gdjs.orman_32oyunCode.GDloser1Objects2.length = 0;
gdjs.orman_32oyunCode.GDclownObjects1.length = 0;
gdjs.orman_32oyunCode.GDclownObjects2.length = 0;
gdjs.orman_32oyunCode.GDloser2Objects1.length = 0;
gdjs.orman_32oyunCode.GDloser2Objects2.length = 0;
gdjs.orman_32oyunCode.GDwinner1Objects1.length = 0;
gdjs.orman_32oyunCode.GDwinner1Objects2.length = 0;
gdjs.orman_32oyunCode.GDwinner2Objects1.length = 0;
gdjs.orman_32oyunCode.GDwinner2Objects2.length = 0;
gdjs.orman_32oyunCode.GDwinner3Objects1.length = 0;
gdjs.orman_32oyunCode.GDwinner3Objects2.length = 0;


return;

}

gdjs['orman_32oyunCode'] = gdjs.orman_32oyunCode;
