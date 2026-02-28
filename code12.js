gdjs.teknolojimonologueson4Code = {};
gdjs.teknolojimonologueson4Code.localVariables = [];
gdjs.teknolojimonologueson4Code.idToCallbackMap = new Map();
gdjs.teknolojimonologueson4Code.GDarkaplanObjects1= [];
gdjs.teknolojimonologueson4Code.GDarkaplanObjects2= [];
gdjs.teknolojimonologueson4Code.GDarkaplanObjects3= [];
gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1= [];
gdjs.teknolojimonologueson4Code.GDs_95252edaObjects2= [];
gdjs.teknolojimonologueson4Code.GDs_95252edaObjects3= [];
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1= [];
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects2= [];
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects3= [];
gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1= [];
gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects2= [];
gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects3= [];
gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1= [];
gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects2= [];
gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects3= [];
gdjs.teknolojimonologueson4Code.GDsiyahObjects1= [];
gdjs.teknolojimonologueson4Code.GDsiyahObjects2= [];
gdjs.teknolojimonologueson4Code.GDsiyahObjects3= [];
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1= [];
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects2= [];
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects3= [];
gdjs.teknolojimonologueson4Code.GDisim_9595textObjects1= [];
gdjs.teknolojimonologueson4Code.GDisim_9595textObjects2= [];
gdjs.teknolojimonologueson4Code.GDisim_9595textObjects3= [];


gdjs.teknolojimonologueson4Code.eventsList0 = function(runtimeScene) {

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


};gdjs.teknolojimonologueson4Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.teknolojimonologueson4Code.GDsiyahObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1[i].hide();
}
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree4");
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.teknolojimonologueson4Code.GDsiyahObjects1);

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
for (var i = 0, k = 0, l = gdjs.teknolojimonologueson4Code.GDsiyahObjects1.length;i<l;++i) {
    if ( gdjs.teknolojimonologueson4Code.GDsiyahObjects1[i].getBehavior("Opacity").getOpacity() == 0 ) {
        isConditionTrue_1 = true;
        gdjs.teknolojimonologueson4Code.GDsiyahObjects1[k] = gdjs.teknolojimonologueson4Code.GDsiyahObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologueson4Code.GDsiyahObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length;i<l;++i) {
    if ( !(gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i].isVisible()) ) {
        isConditionTrue_1 = true;
        gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[k] = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length = k;
}
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25016748);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1 */
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Tween").addObjectOpacityTween2("mert giriş", 255, "easeOutQuad", 1, false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1[i].getBehavior("Tween").addObjectOpacityTween2("mert giriş", 255, "easeOutQuad", 1, false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Tween").addObjectOpacityTween2("süeda giriş", 255, "easeOutQuad", 1, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isRunning();
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.teknolojimonologueson4Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length;i<l;++i) {
    if ( gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Tween").hasFinished("mert giriş") ) {
        isConditionTrue_0 = true;
        gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[k] = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length;i<l;++i) {
    if ( gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Tween").hasFinished("süeda giriş") ) {
        isConditionTrue_0 = true;
        gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1[k] = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1[i];
        ++k;
    }
}
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25025364);
}
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.startFrom("teknomonologson");
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1[i].hide(false);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25027220);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1[i].hide();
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25028100);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25028980);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(0);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25030036);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(2);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25031020);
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
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("uzgunmuh");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25032060);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(1);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25034236);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(2);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25036100);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.teknolojimonologueson4Code.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0) + " " + gdjs.dialogueTree.getCommandParameter(1) + " " + gdjs.dialogueTree.getCommandParameter(2));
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25036020);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mühendis_mert"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mühendis_süeda"), gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1);
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length ;i < len;++i) {
    gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1[i].getBehavior("Animation").setAnimationIndex(0);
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

gdjs.teknolojimonologueson4Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.teknolojimonologueson4Code.GDarkaplanObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDarkaplanObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDarkaplanObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDs_95252edaObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDs_95252edaObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDsiyahObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDsiyahObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDsiyahObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDisim_9595textObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDisim_9595textObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDisim_9595textObjects3.length = 0;

gdjs.teknolojimonologueson4Code.eventsList1(runtimeScene);
gdjs.teknolojimonologueson4Code.GDarkaplanObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDarkaplanObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDarkaplanObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDs_95252edaObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDs_95252edaObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDs_95252edaObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595mertObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDsiyahObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDsiyahObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDsiyahObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDm_95252hendis_9595s_95252edaObjects3.length = 0;
gdjs.teknolojimonologueson4Code.GDisim_9595textObjects1.length = 0;
gdjs.teknolojimonologueson4Code.GDisim_9595textObjects2.length = 0;
gdjs.teknolojimonologueson4Code.GDisim_9595textObjects3.length = 0;


return;

}

gdjs['teknolojimonologueson4Code'] = gdjs.teknolojimonologueson4Code;
