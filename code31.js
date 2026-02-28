gdjs.orman_32son_32monologCode = {};
gdjs.orman_32son_32monologCode.localVariables = [];
gdjs.orman_32son_32monologCode.idToCallbackMap = new Map();
gdjs.orman_32son_32monologCode.GDarkaplanObjects1= [];
gdjs.orman_32son_32monologCode.GDarkaplanObjects2= [];
gdjs.orman_32son_32monologCode.GDarkaplanObjects3= [];
gdjs.orman_32son_32monologCode.GDsiyahObjects1= [];
gdjs.orman_32son_32monologCode.GDsiyahObjects2= [];
gdjs.orman_32son_32monologCode.GDsiyahObjects3= [];
gdjs.orman_32son_32monologCode.GDsincapObjects1= [];
gdjs.orman_32son_32monologCode.GDsincapObjects2= [];
gdjs.orman_32son_32monologCode.GDsincapObjects3= [];
gdjs.orman_32son_32monologCode.GDtav_95351anObjects1= [];
gdjs.orman_32son_32monologCode.GDtav_95351anObjects2= [];
gdjs.orman_32son_32monologCode.GDtav_95351anObjects3= [];
gdjs.orman_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1= [];
gdjs.orman_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595d_95252zObjects2= [];
gdjs.orman_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595d_95252zObjects3= [];
gdjs.orman_32son_32monologCode.GDdiyalogObjects1= [];
gdjs.orman_32son_32monologCode.GDdiyalogObjects2= [];
gdjs.orman_32son_32monologCode.GDdiyalogObjects3= [];
gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1= [];
gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects2= [];
gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects3= [];
gdjs.orman_32son_32monologCode.GDisim_9595textObjects1= [];
gdjs.orman_32son_32monologCode.GDisim_9595textObjects2= [];
gdjs.orman_32son_32monologCode.GDisim_9595textObjects3= [];
gdjs.orman_32son_32monologCode.GDportalObjects1= [];
gdjs.orman_32son_32monologCode.GDportalObjects2= [];
gdjs.orman_32son_32monologCode.GDportalObjects3= [];
gdjs.orman_32son_32monologCode.GDsepetObjects1= [];
gdjs.orman_32son_32monologCode.GDsepetObjects2= [];
gdjs.orman_32son_32monologCode.GDsepetObjects3= [];


gdjs.orman_32son_32monologCode.eventsList0 = function(runtimeScene) {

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


};gdjs.orman_32son_32monologCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.orman_32son_32monologCode.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("portal"), gdjs.orman_32son_32monologCode.GDportalObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.orman_32son_32monologCode.GDsiyahObjects1);
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDdiyalogObjects1[i].hide();
}
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree10");
}
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDportalObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDportalObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23703132);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.orman_32son_32monologCode.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.orman_32son_32monologCode.GDisim_9595textObjects1);
{gdjs.dialogueTree.startFrom("ormanson");
}
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDdiyalogObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "typewriter");
}
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDisim_9595textObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("tesekkur");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23704812);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sincap"), gdjs.orman_32son_32monologCode.GDsincapObjects1);
gdjs.copyArray(runtimeScene.getObjects("tavşan"), gdjs.orman_32son_32monologCode.GDtav_95351anObjects1);
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDsincapObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDsincapObjects1[i].getBehavior("Tween").addObjectPositionTween2("hopla", 387, 316, "easeOutCubic", 0.2, false);
}
}
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDtav_95351anObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDtav_95351anObjects1[i].getBehavior("Tween").addObjectPositionTween2("hopla2", 517, 266, "easeOutCubic", 0.2, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("sincap"), gdjs.orman_32son_32monologCode.GDsincapObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.orman_32son_32monologCode.GDsincapObjects1.length;i<l;++i) {
    if ( gdjs.orman_32son_32monologCode.GDsincapObjects1[i].getBehavior("Tween").hasFinished("hopla") ) {
        isConditionTrue_0 = true;
        gdjs.orman_32son_32monologCode.GDsincapObjects1[k] = gdjs.orman_32son_32monologCode.GDsincapObjects1[i];
        ++k;
    }
}
gdjs.orman_32son_32monologCode.GDsincapObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23706244);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.orman_32son_32monologCode.GDsincapObjects1 */
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDsincapObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDsincapObjects1[i].getBehavior("Tween").addObjectPositionTween2("iniş", 387, 422, "linear", 0.3, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("tavşan"), gdjs.orman_32son_32monologCode.GDtav_95351anObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.orman_32son_32monologCode.GDtav_95351anObjects1.length;i<l;++i) {
    if ( gdjs.orman_32son_32monologCode.GDtav_95351anObjects1[i].getBehavior("Tween").hasFinished("hopla2") ) {
        isConditionTrue_0 = true;
        gdjs.orman_32son_32monologCode.GDtav_95351anObjects1[k] = gdjs.orman_32son_32monologCode.GDtav_95351anObjects1[i];
        ++k;
    }
}
gdjs.orman_32son_32monologCode.GDtav_95351anObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23707196);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.orman_32son_32monologCode.GDtav_95351anObjects1 */
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDtav_95351anObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDtav_95351anObjects1[i].getBehavior("Tween").addObjectPositionTween2("iniş2", 517, 429, "easeInCubic", 0.3, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isRunning();
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.orman_32son_32monologCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23711036);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.orman_32son_32monologCode.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDdiyalogObjects1[i].hide();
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23712036);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.orman_32son_32monologCode.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.orman_32son_32monologCode.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.orman_32son_32monologCode.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0) + " " + gdjs.dialogueTree.getCommandParameter(1) + " " + gdjs.dialogueTree.getCommandParameter(2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.branchTitleHasBeenVisited("ormanson");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23713572);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "teknolojimonologue3", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.orman_32son_32monologCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.orman_32son_32monologCode.GDarkaplanObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDarkaplanObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDarkaplanObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDsiyahObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDsiyahObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDsiyahObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDsincapObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDsincapObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDsincapObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDtav_95351anObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDtav_95351anObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDtav_95351anObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595d_95252zObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595d_95252zObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalogObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalogObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalogObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDisim_9595textObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDisim_9595textObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDisim_9595textObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDportalObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDportalObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDportalObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDsepetObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDsepetObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDsepetObjects3.length = 0;

gdjs.orman_32son_32monologCode.eventsList1(runtimeScene);
gdjs.orman_32son_32monologCode.GDarkaplanObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDarkaplanObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDarkaplanObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDsiyahObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDsiyahObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDsiyahObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDsincapObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDsincapObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDsincapObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDtav_95351anObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDtav_95351anObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDtav_95351anObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595d_95252zObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595d_95252zObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalogObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalogObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalogObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDisim_9595textObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDisim_9595textObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDisim_9595textObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDportalObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDportalObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDportalObjects3.length = 0;
gdjs.orman_32son_32monologCode.GDsepetObjects1.length = 0;
gdjs.orman_32son_32monologCode.GDsepetObjects2.length = 0;
gdjs.orman_32son_32monologCode.GDsepetObjects3.length = 0;


return;

}

gdjs['orman_32son_32monologCode'] = gdjs.orman_32son_32monologCode;
