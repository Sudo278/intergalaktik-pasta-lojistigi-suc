gdjs.star_32wars_32introCode = {};
gdjs.star_32wars_32introCode.localVariables = [];
gdjs.star_32wars_32introCode.idToCallbackMap = new Map();
gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1= [];
gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects2= [];


gdjs.star_32wars_32introCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseInsideCanvas(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22875148);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("star_wars_video"), gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1);
{for(var i = 0, len = gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1.length ;i < len;++i) {
    gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1[i].play();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("star_wars_video"), gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1.length;i<l;++i) {
    if ( gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1[k] = gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1[i];
        ++k;
    }
}
gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23408196);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "intergalaktik market", false);
}
}

}


};

gdjs.star_32wars_32introCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1.length = 0;
gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects2.length = 0;

gdjs.star_32wars_32introCode.eventsList0(runtimeScene);
gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects1.length = 0;
gdjs.star_32wars_32introCode.GDstar_9595wars_9595videoObjects2.length = 0;


return;

}

gdjs['star_32wars_32introCode'] = gdjs.star_32wars_32introCode;
