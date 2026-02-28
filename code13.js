gdjs.fantastik_32evrenCode = {};
gdjs.fantastik_32evrenCode.localVariables = [];
gdjs.fantastik_32evrenCode.idToCallbackMap = new Map();
gdjs.fantastik_32evrenCode.GDs_95252edaObjects1= [];
gdjs.fantastik_32evrenCode.GDs_95252edaObjects2= [];
gdjs.fantastik_32evrenCode.GDs_95252edaObjects3= [];
gdjs.fantastik_32evrenCode.GDparsObjects1= [];
gdjs.fantastik_32evrenCode.GDparsObjects2= [];
gdjs.fantastik_32evrenCode.GDparsObjects3= [];
gdjs.fantastik_32evrenCode.GDNewLightObjects1= [];
gdjs.fantastik_32evrenCode.GDNewLightObjects2= [];
gdjs.fantastik_32evrenCode.GDNewLightObjects3= [];
gdjs.fantastik_32evrenCode.GDNewLight2Objects1= [];
gdjs.fantastik_32evrenCode.GDNewLight2Objects2= [];
gdjs.fantastik_32evrenCode.GDNewLight2Objects3= [];
gdjs.fantastik_32evrenCode.GDSparksObjects1= [];
gdjs.fantastik_32evrenCode.GDSparksObjects2= [];
gdjs.fantastik_32evrenCode.GDSparksObjects3= [];
gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects1= [];
gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects2= [];
gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects3= [];
gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1= [];
gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects2= [];
gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects3= [];
gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1= [];
gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects2= [];
gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects3= [];
gdjs.fantastik_32evrenCode.GDk_95305rm_95305z_95305_9595portalObjects1= [];
gdjs.fantastik_32evrenCode.GDk_95305rm_95305z_95305_9595portalObjects2= [];
gdjs.fantastik_32evrenCode.GDk_95305rm_95305z_95305_9595portalObjects3= [];
gdjs.fantastik_32evrenCode.GDsiyahObjects1= [];
gdjs.fantastik_32evrenCode.GDsiyahObjects2= [];
gdjs.fantastik_32evrenCode.GDsiyahObjects3= [];
gdjs.fantastik_32evrenCode.GDisim_9595textObjects1= [];
gdjs.fantastik_32evrenCode.GDisim_9595textObjects2= [];
gdjs.fantastik_32evrenCode.GDisim_9595textObjects3= [];


gdjs.fantastik_32evrenCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "typewriter") >= 0.02;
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


};gdjs.fantastik_32evrenCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.fantastik_32evrenCode.GDsiyahObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree5");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "portal");
}
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("yuru");
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25106060);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.startFrom("fantastik");
}
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "typewriter");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isRunning();
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.fantastik_32evrenCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25110476);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite"), gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1);
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1[i].setXOffset(gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1[i].getXOffset() + (1));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite"), gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1);
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1[i].setXOffset(gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1[i].getXOffset() + (0));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("dur");
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "portal");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.branchTitleHasBeenVisited("fantastik");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25114948);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "odaanimasyon", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("speaker");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25115740);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.fantastik_32evrenCode.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.fantastik_32evrenCode.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evrenCode.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0) + " " + gdjs.dialogueTree.getCommandParameter(1) + " " + gdjs.dialogueTree.getCommandParameter(2));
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

gdjs.fantastik_32evrenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fantastik_32evrenCode.GDs_95252edaObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDs_95252edaObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDs_95252edaObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDparsObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDparsObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDparsObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDNewLightObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDNewLightObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDNewLightObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDNewLight2Objects1.length = 0;
gdjs.fantastik_32evrenCode.GDNewLight2Objects2.length = 0;
gdjs.fantastik_32evrenCode.GDNewLight2Objects3.length = 0;
gdjs.fantastik_32evrenCode.GDSparksObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDSparksObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDSparksObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDk_95305rm_95305z_95305_9595portalObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDk_95305rm_95305z_95305_9595portalObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDk_95305rm_95305z_95305_9595portalObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDsiyahObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDsiyahObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDsiyahObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDisim_9595textObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDisim_9595textObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDisim_9595textObjects3.length = 0;

gdjs.fantastik_32evrenCode.eventsList1(runtimeScene);
gdjs.fantastik_32evrenCode.GDs_95252edaObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDs_95252edaObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDs_95252edaObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDparsObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDparsObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDparsObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDNewLightObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDNewLightObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDNewLightObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDNewLight2Objects1.length = 0;
gdjs.fantastik_32evrenCode.GDNewLight2Objects2.length = 0;
gdjs.fantastik_32evrenCode.GDNewLight2Objects3.length = 0;
gdjs.fantastik_32evrenCode.GDSparksObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDSparksObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDSparksObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDdialogue_9595boxObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDk_95305rm_95305z_95305_9595portalObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDk_95305rm_95305z_95305_9595portalObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDk_95305rm_95305z_95305_9595portalObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDsiyahObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDsiyahObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDsiyahObjects3.length = 0;
gdjs.fantastik_32evrenCode.GDisim_9595textObjects1.length = 0;
gdjs.fantastik_32evrenCode.GDisim_9595textObjects2.length = 0;
gdjs.fantastik_32evrenCode.GDisim_9595textObjects3.length = 0;


return;

}

gdjs['fantastik_32evrenCode'] = gdjs.fantastik_32evrenCode;
