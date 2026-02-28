gdjs.teknolojimonologueson3Code = {};
gdjs.teknolojimonologueson3Code.localVariables = [];
gdjs.teknolojimonologueson3Code.idToCallbackMap = new Map();
gdjs.teknolojimonologueson3Code.GDarkaplanObjects1= [];
gdjs.teknolojimonologueson3Code.GDarkaplanObjects2= [];
gdjs.teknolojimonologueson3Code.GDarkaplanObjects3= [];
gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1= [];
gdjs.teknolojimonologueson3Code.GDs_95252edaObjects2= [];
gdjs.teknolojimonologueson3Code.GDs_95252edaObjects3= [];
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1= [];
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects2= [];
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects3= [];
gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1= [];
gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects2= [];
gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects3= [];
gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1= [];
gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects2= [];
gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects3= [];
gdjs.teknolojimonologueson3Code.GDsiyahObjects1= [];
gdjs.teknolojimonologueson3Code.GDsiyahObjects2= [];
gdjs.teknolojimonologueson3Code.GDsiyahObjects3= [];
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1= [];
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects2= [];
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects3= [];
gdjs.teknolojimonologueson3Code.GDisim_9595textObjects1= [];
gdjs.teknolojimonologueson3Code.GDisim_9595textObjects2= [];
gdjs.teknolojimonologueson3Code.GDisim_9595textObjects3= [];


gdjs.teknolojimonologueson3Code.eventsList0 = function(runtimeScene) {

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


};gdjs.teknolojimonologueson3Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.teknolojimonologueson3Code.GDsiyahObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1[i].hide();
}
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree4");
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.teknolojimonologueson3Code.GDsiyahObjects1);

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
for (var i = 0, k = 0, l = gdjs.teknolojimonologueson3Code.GDsiyahObjects1.length;i<l;++i) {
    if ( gdjs.teknolojimonologueson3Code.GDsiyahObjects1[i].getBehavior("Opacity").getOpacity() == 0 ) {
        isConditionTrue_1 = true;
        gdjs.teknolojimonologueson3Code.GDsiyahObjects1[k] = gdjs.teknolojimonologueson3Code.GDsiyahObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologueson3Code.GDsiyahObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length;i<l;++i) {
    if ( !(gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i].isVisible()) ) {
        isConditionTrue_1 = true;
        gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[k] = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length = k;
}
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24928588);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1 */
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Tween").addObjectOpacityTween2("mert giriş", 255, "easeOutQuad", 1, false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1[i].getBehavior("Tween").addObjectOpacityTween2("mert giriş", 255, "easeOutQuad", 1, false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Tween").addObjectOpacityTween2("süeda giriş", 255, "easeOutQuad", 1, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isRunning();
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.teknolojimonologueson3Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length;i<l;++i) {
    if ( gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Tween").hasFinished("mert giriş") ) {
        isConditionTrue_0 = true;
        gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[k] = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length;i<l;++i) {
    if ( gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Tween").hasFinished("süeda giriş") ) {
        isConditionTrue_0 = true;
        gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1[k] = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24936444);
}
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.startFrom("teknomonologson");
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "typewriter");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24938300);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("utan");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24939180);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("duz");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24940060);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("mutlu");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24941116);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.branchTitleHasBeenVisited("teknomonologson");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24942100);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fantastik evren", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("uzgunmuh");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24943428);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(1);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24945604);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("speaker");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24947468);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.teknolojimonologueson3Code.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0) + " " + gdjs.dialogueTree.getCommandParameter(1) + " " + gdjs.dialogueTree.getCommandParameter(2));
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24947388);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(0);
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

gdjs.teknolojimonologueson3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.teknolojimonologueson3Code.GDarkaplanObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDarkaplanObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDarkaplanObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDs_95252edaObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDs_95252edaObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDsiyahObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDsiyahObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDsiyahObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDisim_9595textObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDisim_9595textObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDisim_9595textObjects3.length = 0;

gdjs.teknolojimonologueson3Code.eventsList1(runtimeScene);
gdjs.teknolojimonologueson3Code.GDarkaplanObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDarkaplanObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDarkaplanObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDs_95252edaObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDs_95252edaObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDs_95252edaObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595mertObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDsiyahObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDsiyahObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDsiyahObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDm_95252hendis_9595s_95252edaObjects3.length = 0;
gdjs.teknolojimonologueson3Code.GDisim_9595textObjects1.length = 0;
gdjs.teknolojimonologueson3Code.GDisim_9595textObjects2.length = 0;
gdjs.teknolojimonologueson3Code.GDisim_9595textObjects3.length = 0;


return;

}

gdjs['teknolojimonologueson3Code'] = gdjs.teknolojimonologueson3Code;
