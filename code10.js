gdjs.teknolojimonologue4Code = {};
gdjs.teknolojimonologue4Code.localVariables = [];
gdjs.teknolojimonologue4Code.idToCallbackMap = new Map();
gdjs.teknolojimonologue4Code.GDarkaplanObjects1= [];
gdjs.teknolojimonologue4Code.GDarkaplanObjects2= [];
gdjs.teknolojimonologue4Code.GDarkaplanObjects3= [];
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1= [];
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects2= [];
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects3= [];
gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects1= [];
gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects2= [];
gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects3= [];
gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1= [];
gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects2= [];
gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects3= [];
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1= [];
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects2= [];
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects3= [];
gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1= [];
gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects2= [];
gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects3= [];
gdjs.teknolojimonologue4Code.GDsiyahObjects1= [];
gdjs.teknolojimonologue4Code.GDsiyahObjects2= [];
gdjs.teknolojimonologue4Code.GDsiyahObjects3= [];
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1= [];
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects2= [];
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects3= [];
gdjs.teknolojimonologue4Code.GDisim_9595textObjects1= [];
gdjs.teknolojimonologue4Code.GDisim_9595textObjects2= [];
gdjs.teknolojimonologue4Code.GDisim_9595textObjects3= [];


gdjs.teknolojimonologue4Code.eventsList0 = function(runtimeScene) {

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


};gdjs.teknolojimonologue4Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("mavi_portal"), gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.teknolojimonologue4Code.GDsiyahObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda_yeşil_düz"), gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1);
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1[i].hide();
}
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "portal");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "süeda");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree3");
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.teknolojimonologue4Code.GDsiyahObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.isMouseInsideCanvas(runtimeScene);
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologue4Code.GDsiyahObjects1.length;i<l;++i) {
    if ( gdjs.teknolojimonologue4Code.GDsiyahObjects1[i].getBehavior("Opacity").getOpacity() == 0 ) {
        isConditionTrue_1 = true;
        gdjs.teknolojimonologue4Code.GDsiyahObjects1[k] = gdjs.teknolojimonologue4Code.GDsiyahObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologue4Code.GDsiyahObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length;i<l;++i) {
    if ( !(gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].isVisible()) ) {
        isConditionTrue_1 = true;
        gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[k] = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length = k;
}
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24832316);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1 */
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Tween").addObjectOpacityTween2("mert giriş", 255, "easeOutQuad", 1, false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sueda giriş", 255, "easeOutQuad", 1, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length;i<l;++i) {
    if ( gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Tween").hasFinished("mert giriş") ) {
        isConditionTrue_0 = true;
        gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[k] = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24836276);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.startFrom("teknomonolog");
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}

{ //Subevents
gdjs.teknolojimonologue4Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24841412);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("ara_sahne_baslat");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24842540);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24843748);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("mavi_portal"), gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda_yeşil_düz"), gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1);
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects1[i].hide(false);
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "süeda");
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "portal");
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1[i].getBehavior("Tween").addObjectOpacityTween2("süeda giriş", 255, "linear", 1, false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1[i].hide();
}
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("süeda_yeşil_düz"), gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.isMouseInsideCanvas(runtimeScene);
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length;i<l;++i) {
    if ( gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1[i].isVisible() ) {
        isConditionTrue_1 = true;
        gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1[k] = gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24847876);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{gdjs.dialogueTree.goToNextDialogueLine();
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.branchTitleHasBeenVisited("teknomonolog");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24849700);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "teknoloji evreni2", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("speaker");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24850604);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.teknolojimonologue4Code.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0) + " " + gdjs.dialogueTree.getCommandParameter(1) + " " + gdjs.dialogueTree.getCommandParameter(2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("mutlumuh");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24852308);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("uzgunmuh");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24854252);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("duzmuh");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24856196);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(0);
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

gdjs.teknolojimonologue4Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.teknolojimonologue4Code.GDarkaplanObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDarkaplanObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDarkaplanObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDsiyahObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDsiyahObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDsiyahObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDisim_9595textObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDisim_9595textObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDisim_9595textObjects3.length = 0;

gdjs.teknolojimonologue4Code.eventsList1(runtimeScene);
gdjs.teknolojimonologue4Code.GDarkaplanObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDarkaplanObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDarkaplanObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDs_95252eda_9595ye_95351il_9595d_95252zObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDmavi_9595portalObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595mertObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDsiyahObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDsiyahObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDsiyahObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDm_95252hendis_9595s_95252edaObjects3.length = 0;
gdjs.teknolojimonologue4Code.GDisim_9595textObjects1.length = 0;
gdjs.teknolojimonologue4Code.GDisim_9595textObjects2.length = 0;
gdjs.teknolojimonologue4Code.GDisim_9595textObjects3.length = 0;


return;

}

gdjs['teknolojimonologue4Code'] = gdjs.teknolojimonologue4Code;
