gdjs.creditsCode = {};
gdjs.creditsCode.localVariables = [];
gdjs.creditsCode.idToCallbackMap = new Map();
gdjs.creditsCode.GDarkaplanObjects1= [];
gdjs.creditsCode.GDarkaplanObjects2= [];
gdjs.creditsCode.GDcredits_9595rextObjects1= [];
gdjs.creditsCode.GDcredits_9595rextObjects2= [];
gdjs.creditsCode.GDuzak_9595butonObjects1= [];
gdjs.creditsCode.GDuzak_9595butonObjects2= [];
gdjs.creditsCode.GDNewSpriteObjects1= [];
gdjs.creditsCode.GDNewSpriteObjects2= [];
gdjs.creditsCode.GDgeri_9595butonObjects1= [];
gdjs.creditsCode.GDgeri_9595butonObjects2= [];
gdjs.creditsCode.GDgeri_9595textObjects1= [];
gdjs.creditsCode.GDgeri_9595textObjects2= [];


gdjs.creditsCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("credits_rext"), gdjs.creditsCode.GDcredits_9595rextObjects1);
gdjs.copyArray(runtimeScene.getObjects("uzak_buton"), gdjs.creditsCode.GDuzak_9595butonObjects1);
{for(var i = 0, len = gdjs.creditsCode.GDcredits_9595rextObjects1.length ;i < len;++i) {
    gdjs.creditsCode.GDcredits_9595rextObjects1[i].addForceTowardObject((gdjs.creditsCode.GDuzak_9595butonObjects1.length !== 0 ? gdjs.creditsCode.GDuzak_9595butonObjects1[0] : null), 100, 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("geri_buton"), gdjs.creditsCode.GDgeri_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.creditsCode.GDgeri_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.creditsCode.GDgeri_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.creditsCode.GDgeri_9595butonObjects1[k] = gdjs.creditsCode.GDgeri_9595butonObjects1[i];
        ++k;
    }
}
gdjs.creditsCode.GDgeri_9595butonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22195948);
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

gdjs.creditsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.creditsCode.GDarkaplanObjects1.length = 0;
gdjs.creditsCode.GDarkaplanObjects2.length = 0;
gdjs.creditsCode.GDcredits_9595rextObjects1.length = 0;
gdjs.creditsCode.GDcredits_9595rextObjects2.length = 0;
gdjs.creditsCode.GDuzak_9595butonObjects1.length = 0;
gdjs.creditsCode.GDuzak_9595butonObjects2.length = 0;
gdjs.creditsCode.GDNewSpriteObjects1.length = 0;
gdjs.creditsCode.GDNewSpriteObjects2.length = 0;
gdjs.creditsCode.GDgeri_9595butonObjects1.length = 0;
gdjs.creditsCode.GDgeri_9595butonObjects2.length = 0;
gdjs.creditsCode.GDgeri_9595textObjects1.length = 0;
gdjs.creditsCode.GDgeri_9595textObjects2.length = 0;

gdjs.creditsCode.eventsList0(runtimeScene);
gdjs.creditsCode.GDarkaplanObjects1.length = 0;
gdjs.creditsCode.GDarkaplanObjects2.length = 0;
gdjs.creditsCode.GDcredits_9595rextObjects1.length = 0;
gdjs.creditsCode.GDcredits_9595rextObjects2.length = 0;
gdjs.creditsCode.GDuzak_9595butonObjects1.length = 0;
gdjs.creditsCode.GDuzak_9595butonObjects2.length = 0;
gdjs.creditsCode.GDNewSpriteObjects1.length = 0;
gdjs.creditsCode.GDNewSpriteObjects2.length = 0;
gdjs.creditsCode.GDgeri_9595butonObjects1.length = 0;
gdjs.creditsCode.GDgeri_9595butonObjects2.length = 0;
gdjs.creditsCode.GDgeri_9595textObjects1.length = 0;
gdjs.creditsCode.GDgeri_9595textObjects2.length = 0;


return;

}

gdjs['creditsCode'] = gdjs.creditsCode;
