gdjs.fantastik_32evren2Code = {};
gdjs.fantastik_32evren2Code.localVariables = [];
gdjs.fantastik_32evren2Code.idToCallbackMap = new Map();
gdjs.fantastik_32evren2Code.GDs_95252edaObjects1= [];
gdjs.fantastik_32evren2Code.GDs_95252edaObjects2= [];
gdjs.fantastik_32evren2Code.GDs_95252edaObjects3= [];
gdjs.fantastik_32evren2Code.GDparsObjects1= [];
gdjs.fantastik_32evren2Code.GDparsObjects2= [];
gdjs.fantastik_32evren2Code.GDparsObjects3= [];
gdjs.fantastik_32evren2Code.GDNewLightObjects1= [];
gdjs.fantastik_32evren2Code.GDNewLightObjects2= [];
gdjs.fantastik_32evren2Code.GDNewLightObjects3= [];
gdjs.fantastik_32evren2Code.GDNewLight2Objects1= [];
gdjs.fantastik_32evren2Code.GDNewLight2Objects2= [];
gdjs.fantastik_32evren2Code.GDNewLight2Objects3= [];
gdjs.fantastik_32evren2Code.GDSparksObjects1= [];
gdjs.fantastik_32evren2Code.GDSparksObjects2= [];
gdjs.fantastik_32evren2Code.GDSparksObjects3= [];
gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects1= [];
gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects2= [];
gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects3= [];
gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1= [];
gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects2= [];
gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects3= [];
gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1= [];
gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects2= [];
gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects3= [];
gdjs.fantastik_32evren2Code.GDk_95305rm_95305z_95305_9595portalObjects1= [];
gdjs.fantastik_32evren2Code.GDk_95305rm_95305z_95305_9595portalObjects2= [];
gdjs.fantastik_32evren2Code.GDk_95305rm_95305z_95305_9595portalObjects3= [];
gdjs.fantastik_32evren2Code.GDsiyahObjects1= [];
gdjs.fantastik_32evren2Code.GDsiyahObjects2= [];
gdjs.fantastik_32evren2Code.GDsiyahObjects3= [];
gdjs.fantastik_32evren2Code.GDisim_9595textObjects1= [];
gdjs.fantastik_32evren2Code.GDisim_9595textObjects2= [];
gdjs.fantastik_32evren2Code.GDisim_9595textObjects3= [];


gdjs.fantastik_32evren2Code.eventsList0 = function(runtimeScene) {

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


};gdjs.fantastik_32evren2Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.fantastik_32evren2Code.GDsiyahObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree5");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "portal");
}
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25173996);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.startFrom("fantastik");
}
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.fantastik_32evren2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25178412);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite"), gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1);
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1[i].setXOffset(gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1[i].getXOffset() + (1));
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
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite"), gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1);
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1[i].setXOffset(gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1[i].getXOffset() + (0));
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25182884);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "evrenler", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("speaker");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25183660);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.fantastik_32evren2Code.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.fantastik_32evren2Code.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.fantastik_32evren2Code.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0) + " " + gdjs.dialogueTree.getCommandParameter(1) + " " + gdjs.dialogueTree.getCommandParameter(2));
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

gdjs.fantastik_32evren2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fantastik_32evren2Code.GDs_95252edaObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDs_95252edaObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDs_95252edaObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDparsObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDparsObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDparsObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDNewLightObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDNewLightObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDNewLightObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDNewLight2Objects1.length = 0;
gdjs.fantastik_32evren2Code.GDNewLight2Objects2.length = 0;
gdjs.fantastik_32evren2Code.GDNewLight2Objects3.length = 0;
gdjs.fantastik_32evren2Code.GDSparksObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDSparksObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDSparksObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDk_95305rm_95305z_95305_9595portalObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDk_95305rm_95305z_95305_9595portalObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDk_95305rm_95305z_95305_9595portalObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDsiyahObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDsiyahObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDsiyahObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDisim_9595textObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDisim_9595textObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDisim_9595textObjects3.length = 0;

gdjs.fantastik_32evren2Code.eventsList1(runtimeScene);
gdjs.fantastik_32evren2Code.GDs_95252edaObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDs_95252edaObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDs_95252edaObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDparsObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDparsObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDparsObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDNewLightObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDNewLightObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDNewLightObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDNewLight2Objects1.length = 0;
gdjs.fantastik_32evren2Code.GDNewLight2Objects2.length = 0;
gdjs.fantastik_32evren2Code.GDNewLight2Objects3.length = 0;
gdjs.fantastik_32evren2Code.GDSparksObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDSparksObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDSparksObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDk_95305rm_95305z_95305_9595portalObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDk_95305rm_95305z_95305_9595portalObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDk_95305rm_95305z_95305_9595portalObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDsiyahObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDsiyahObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDsiyahObjects3.length = 0;
gdjs.fantastik_32evren2Code.GDisim_9595textObjects1.length = 0;
gdjs.fantastik_32evren2Code.GDisim_9595textObjects2.length = 0;
gdjs.fantastik_32evren2Code.GDisim_9595textObjects3.length = 0;


return;

}

gdjs['fantastik_32evren2Code'] = gdjs.fantastik_32evren2Code;
