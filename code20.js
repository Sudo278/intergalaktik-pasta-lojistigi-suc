gdjs.sonCode = {};
gdjs.sonCode.localVariables = [];
gdjs.sonCode.idToCallbackMap = new Map();
gdjs.sonCode.GDarkaplanObjects1= [];
gdjs.sonCode.GDarkaplanObjects2= [];
gdjs.sonCode.GDBonusObjects1= [];
gdjs.sonCode.GDBonusObjects2= [];
gdjs.sonCode.GDCreditsObjects1= [];
gdjs.sonCode.GDCreditsObjects2= [];
gdjs.sonCode.GDbonus_9595textObjects1= [];
gdjs.sonCode.GDbonus_9595textObjects2= [];
gdjs.sonCode.GDcredits_9595textObjects1= [];
gdjs.sonCode.GDcredits_9595textObjects2= [];
gdjs.sonCode.GDdiyalogObjects1= [];
gdjs.sonCode.GDdiyalogObjects2= [];
gdjs.sonCode.GDoyun_9595bitti_9595textObjects1= [];
gdjs.sonCode.GDoyun_9595bitti_9595textObjects2= [];
gdjs.sonCode.GDevrenler_9595butonObjects1= [];
gdjs.sonCode.GDevrenler_9595butonObjects2= [];
gdjs.sonCode.GDevrenler_9595textObjects1= [];
gdjs.sonCode.GDevrenler_9595textObjects2= [];


gdjs.sonCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Bonus"), gdjs.sonCode.GDBonusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sonCode.GDBonusObjects1.length;i<l;++i) {
    if ( gdjs.sonCode.GDBonusObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sonCode.GDBonusObjects1[k] = gdjs.sonCode.GDBonusObjects1[i];
        ++k;
    }
}
gdjs.sonCode.GDBonusObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "makarna", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.sonCode.GDCreditsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sonCode.GDCreditsObjects1.length;i<l;++i) {
    if ( gdjs.sonCode.GDCreditsObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sonCode.GDCreditsObjects1[k] = gdjs.sonCode.GDCreditsObjects1[i];
        ++k;
    }
}
gdjs.sonCode.GDCreditsObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "credits", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("evrenler_buton"), gdjs.sonCode.GDevrenler_9595butonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.sonCode.GDevrenler_9595butonObjects1.length;i<l;++i) {
    if ( gdjs.sonCode.GDevrenler_9595butonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.sonCode.GDevrenler_9595butonObjects1[k] = gdjs.sonCode.GDevrenler_9595butonObjects1[i];
        ++k;
    }
}
gdjs.sonCode.GDevrenler_9595butonObjects1.length = k;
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


};

gdjs.sonCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.sonCode.GDarkaplanObjects1.length = 0;
gdjs.sonCode.GDarkaplanObjects2.length = 0;
gdjs.sonCode.GDBonusObjects1.length = 0;
gdjs.sonCode.GDBonusObjects2.length = 0;
gdjs.sonCode.GDCreditsObjects1.length = 0;
gdjs.sonCode.GDCreditsObjects2.length = 0;
gdjs.sonCode.GDbonus_9595textObjects1.length = 0;
gdjs.sonCode.GDbonus_9595textObjects2.length = 0;
gdjs.sonCode.GDcredits_9595textObjects1.length = 0;
gdjs.sonCode.GDcredits_9595textObjects2.length = 0;
gdjs.sonCode.GDdiyalogObjects1.length = 0;
gdjs.sonCode.GDdiyalogObjects2.length = 0;
gdjs.sonCode.GDoyun_9595bitti_9595textObjects1.length = 0;
gdjs.sonCode.GDoyun_9595bitti_9595textObjects2.length = 0;
gdjs.sonCode.GDevrenler_9595butonObjects1.length = 0;
gdjs.sonCode.GDevrenler_9595butonObjects2.length = 0;
gdjs.sonCode.GDevrenler_9595textObjects1.length = 0;
gdjs.sonCode.GDevrenler_9595textObjects2.length = 0;

gdjs.sonCode.eventsList0(runtimeScene);
gdjs.sonCode.GDarkaplanObjects1.length = 0;
gdjs.sonCode.GDarkaplanObjects2.length = 0;
gdjs.sonCode.GDBonusObjects1.length = 0;
gdjs.sonCode.GDBonusObjects2.length = 0;
gdjs.sonCode.GDCreditsObjects1.length = 0;
gdjs.sonCode.GDCreditsObjects2.length = 0;
gdjs.sonCode.GDbonus_9595textObjects1.length = 0;
gdjs.sonCode.GDbonus_9595textObjects2.length = 0;
gdjs.sonCode.GDcredits_9595textObjects1.length = 0;
gdjs.sonCode.GDcredits_9595textObjects2.length = 0;
gdjs.sonCode.GDdiyalogObjects1.length = 0;
gdjs.sonCode.GDdiyalogObjects2.length = 0;
gdjs.sonCode.GDoyun_9595bitti_9595textObjects1.length = 0;
gdjs.sonCode.GDoyun_9595bitti_9595textObjects2.length = 0;
gdjs.sonCode.GDevrenler_9595butonObjects1.length = 0;
gdjs.sonCode.GDevrenler_9595butonObjects2.length = 0;
gdjs.sonCode.GDevrenler_9595textObjects1.length = 0;
gdjs.sonCode.GDevrenler_9595textObjects2.length = 0;


return;

}

gdjs['sonCode'] = gdjs.sonCode;
