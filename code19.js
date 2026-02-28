gdjs.Giri_351Code = {};
gdjs.Giri_351Code.localVariables = [];
gdjs.Giri_351Code.idToCallbackMap = new Map();
gdjs.Giri_351Code.GDarkaplanObjects1= [];
gdjs.Giri_351Code.GDarkaplanObjects2= [];
gdjs.Giri_351Code.GDbaslik1Objects1= [];
gdjs.Giri_351Code.GDbaslik1Objects2= [];
gdjs.Giri_351Code.GDoyna_9595butonObjects1= [];
gdjs.Giri_351Code.GDoyna_9595butonObjects2= [];
gdjs.Giri_351Code.GDsiyahObjects1= [];
gdjs.Giri_351Code.GDsiyahObjects2= [];
gdjs.Giri_351Code.GDbaslik2Objects1= [];
gdjs.Giri_351Code.GDbaslik2Objects2= [];


gdjs.Giri_351Code.mapOfGDgdjs_9546Giri_9595351Code_9546GDoyna_95959595butonObjects1Objects = Hashtable.newFrom({"oyna_buton": gdjs.Giri_351Code.GDoyna_9595butonObjects1});
gdjs.Giri_351Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.Giri_351Code.GDsiyahObjects1);
{for(var i = 0, len = gdjs.Giri_351Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.Giri_351Code.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Giri_351Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.Giri_351Code.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("start", 0, "easeInOutQuad", 1, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("oyna_buton"), gdjs.Giri_351Code.GDoyna_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Giri_351Code.mapOfGDgdjs_9546Giri_9595351Code_9546GDoyna_95959595butonObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25612212);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.Giri_351Code.GDsiyahObjects1);
{for(var i = 0, len = gdjs.Giri_351Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.Giri_351Code.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("end", 255, "easeInOutQuad", 1, false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tiklandi");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "tiklandi") >= 1;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25613692);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "star wars intro", false);
}
}

}


};

gdjs.Giri_351Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Giri_351Code.GDarkaplanObjects1.length = 0;
gdjs.Giri_351Code.GDarkaplanObjects2.length = 0;
gdjs.Giri_351Code.GDbaslik1Objects1.length = 0;
gdjs.Giri_351Code.GDbaslik1Objects2.length = 0;
gdjs.Giri_351Code.GDoyna_9595butonObjects1.length = 0;
gdjs.Giri_351Code.GDoyna_9595butonObjects2.length = 0;
gdjs.Giri_351Code.GDsiyahObjects1.length = 0;
gdjs.Giri_351Code.GDsiyahObjects2.length = 0;
gdjs.Giri_351Code.GDbaslik2Objects1.length = 0;
gdjs.Giri_351Code.GDbaslik2Objects2.length = 0;

gdjs.Giri_351Code.eventsList0(runtimeScene);
gdjs.Giri_351Code.GDarkaplanObjects1.length = 0;
gdjs.Giri_351Code.GDarkaplanObjects2.length = 0;
gdjs.Giri_351Code.GDbaslik1Objects1.length = 0;
gdjs.Giri_351Code.GDbaslik1Objects2.length = 0;
gdjs.Giri_351Code.GDoyna_9595butonObjects1.length = 0;
gdjs.Giri_351Code.GDoyna_9595butonObjects2.length = 0;
gdjs.Giri_351Code.GDsiyahObjects1.length = 0;
gdjs.Giri_351Code.GDsiyahObjects2.length = 0;
gdjs.Giri_351Code.GDbaslik2Objects1.length = 0;
gdjs.Giri_351Code.GDbaslik2Objects2.length = 0;


return;

}

gdjs['Giri_351Code'] = gdjs.Giri_351Code;
