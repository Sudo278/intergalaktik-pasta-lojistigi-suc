gdjs.orman_32giri_3512Code = {};
gdjs.orman_32giri_3512Code.localVariables = [];
gdjs.orman_32giri_3512Code.idToCallbackMap = new Map();
gdjs.orman_32giri_3512Code.GDarkaplanObjects1= [];
gdjs.orman_32giri_3512Code.GDarkaplanObjects2= [];
gdjs.orman_32giri_3512Code.GDarkaplanObjects3= [];
gdjs.orman_32giri_3512Code.GDsiyahObjects1= [];
gdjs.orman_32giri_3512Code.GDsiyahObjects2= [];
gdjs.orman_32giri_3512Code.GDsiyahObjects3= [];
gdjs.orman_32giri_3512Code.GDsincapObjects1= [];
gdjs.orman_32giri_3512Code.GDsincapObjects2= [];
gdjs.orman_32giri_3512Code.GDsincapObjects3= [];
gdjs.orman_32giri_3512Code.GDtav_95351anObjects1= [];
gdjs.orman_32giri_3512Code.GDtav_95351anObjects2= [];
gdjs.orman_32giri_3512Code.GDtav_95351anObjects3= [];
gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1= [];
gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects2= [];
gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects3= [];
gdjs.orman_32giri_3512Code.GDdiyalogObjects1= [];
gdjs.orman_32giri_3512Code.GDdiyalogObjects2= [];
gdjs.orman_32giri_3512Code.GDdiyalogObjects3= [];
gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1= [];
gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects2= [];
gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects3= [];
gdjs.orman_32giri_3512Code.GDisim_9595textObjects1= [];
gdjs.orman_32giri_3512Code.GDisim_9595textObjects2= [];
gdjs.orman_32giri_3512Code.GDisim_9595textObjects3= [];
gdjs.orman_32giri_3512Code.GDportalObjects1= [];
gdjs.orman_32giri_3512Code.GDportalObjects2= [];
gdjs.orman_32giri_3512Code.GDportalObjects3= [];
gdjs.orman_32giri_3512Code.GDsepetObjects1= [];
gdjs.orman_32giri_3512Code.GDsepetObjects2= [];
gdjs.orman_32giri_3512Code.GDsepetObjects3= [];


gdjs.orman_32giri_3512Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "typewriter") >= 0.03;
if (isConditionTrue_0) {
{gdjs.dialogueTree.scrollClippedText();
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "typewriter");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.hasClippedScrollingCompleted();
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.goToNextDialogueLine();
}
}

}


};gdjs.orman_32giri_3512Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.orman_32giri_3512Code.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("portal"), gdjs.orman_32giri_3512Code.GDportalObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.orman_32giri_3512Code.GDsiyahObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda_yeşil_düz"), gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1);
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDdiyalogObjects1[i].hide();
}
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree9");
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDportalObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDportalObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25076812);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.orman_32giri_3512Code.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.orman_32giri_3512Code.GDisim_9595textObjects1);
{gdjs.dialogueTree.startFrom("ormangiriş");
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDdiyalogObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "typewriter");
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDisim_9595textObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isRunning();
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.orman_32giri_3512Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25081356);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.orman_32giri_3512Code.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDdiyalogObjects1[i].hide();
}
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("speaker");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25082332);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.orman_32giri_3512Code.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0) + " " + gdjs.dialogueTree.getCommandParameter(1) + " " + gdjs.dialogueTree.getCommandParameter(2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.branchTitleHasBeenVisited("ormangiriş");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25084012);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "orman oyun2", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("portal");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25085116);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("portal"), gdjs.orman_32giri_3512Code.GDportalObjects1);
gdjs.copyArray(runtimeScene.getObjects("sincap"), gdjs.orman_32giri_3512Code.GDsincapObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda_yeşil_düz"), gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1);
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDsincapObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDsincapObjects1[i].addForce(0, 30, 0);
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDportalObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDportalObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDportalObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDportalObjects1[i].getBehavior("Tween").addObjectOpacityTween2("portal", 0, "easeOutCirc", 0.5, false);
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDportalObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDportalObjects1[i].getBehavior("Tween").addObjectOpacityTween2("süeda", 0, "easeOutCirc", 0.5, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("portal"), gdjs.orman_32giri_3512Code.GDportalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.orman_32giri_3512Code.GDportalObjects1.length;i<l;++i) {
    if ( gdjs.orman_32giri_3512Code.GDportalObjects1[i].getBehavior("Tween").hasFinished("portal") ) {
        isConditionTrue_0 = true;
        gdjs.orman_32giri_3512Code.GDportalObjects1[k] = gdjs.orman_32giri_3512Code.GDportalObjects1[i];
        ++k;
    }
}
gdjs.orman_32giri_3512Code.GDportalObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25079084);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sincap"), gdjs.orman_32giri_3512Code.GDsincapObjects1);
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDsincapObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDsincapObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDsincapObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDsincapObjects1[i].getBehavior("Tween").addObjectPositionTween2("hopla", 387, 316, "easeOutCubic", 0.2, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("sincap"), gdjs.orman_32giri_3512Code.GDsincapObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.orman_32giri_3512Code.GDsincapObjects1.length;i<l;++i) {
    if ( gdjs.orman_32giri_3512Code.GDsincapObjects1[i].getBehavior("Tween").hasFinished("hopla") ) {
        isConditionTrue_0 = true;
        gdjs.orman_32giri_3512Code.GDsincapObjects1[k] = gdjs.orman_32giri_3512Code.GDsincapObjects1[i];
        ++k;
    }
}
gdjs.orman_32giri_3512Code.GDsincapObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.orman_32giri_3512Code.GDsincapObjects1 */
{for(var i = 0, len = gdjs.orman_32giri_3512Code.GDsincapObjects1.length ;i < len;++i) {
    gdjs.orman_32giri_3512Code.GDsincapObjects1[i].getBehavior("Tween").addObjectPositionTween2("iniş", 387, 422, "linear", 0.3, false);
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

gdjs.orman_32giri_3512Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.orman_32giri_3512Code.GDarkaplanObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDarkaplanObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDarkaplanObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDsiyahObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDsiyahObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDsiyahObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDsincapObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDsincapObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDsincapObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDtav_95351anObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDtav_95351anObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDtav_95351anObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalogObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalogObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalogObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDisim_9595textObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDisim_9595textObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDisim_9595textObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDportalObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDportalObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDportalObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDsepetObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDsepetObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDsepetObjects3.length = 0;

gdjs.orman_32giri_3512Code.eventsList1(runtimeScene);
gdjs.orman_32giri_3512Code.GDarkaplanObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDarkaplanObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDarkaplanObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDsiyahObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDsiyahObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDsiyahObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDsincapObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDsincapObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDsincapObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDtav_95351anObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDtav_95351anObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDtav_95351anObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalogObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalogObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalogObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDisim_9595textObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDisim_9595textObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDisim_9595textObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDportalObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDportalObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDportalObjects3.length = 0;
gdjs.orman_32giri_3512Code.GDsepetObjects1.length = 0;
gdjs.orman_32giri_3512Code.GDsepetObjects2.length = 0;
gdjs.orman_32giri_3512Code.GDsepetObjects3.length = 0;


return;

}

gdjs['orman_32giri_3512Code'] = gdjs.orman_32giri_3512Code;
