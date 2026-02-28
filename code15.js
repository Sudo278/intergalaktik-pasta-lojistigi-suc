gdjs.odaanimasyonCode = {};
gdjs.odaanimasyonCode.localVariables = [];
gdjs.odaanimasyonCode.idToCallbackMap = new Map();
gdjs.odaanimasyonCode.GDarkaplanObjects1= [];
gdjs.odaanimasyonCode.GDarkaplanObjects2= [];
gdjs.odaanimasyonCode.GDarkaplanObjects3= [];
gdjs.odaanimasyonCode.GDmertObjects1= [];
gdjs.odaanimasyonCode.GDmertObjects2= [];
gdjs.odaanimasyonCode.GDmertObjects3= [];
gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects1= [];
gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects2= [];
gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects3= [];
gdjs.odaanimasyonCode.GDs_95252edaObjects1= [];
gdjs.odaanimasyonCode.GDs_95252edaObjects2= [];
gdjs.odaanimasyonCode.GDs_95252edaObjects3= [];
gdjs.odaanimasyonCode.GDmert_9595ortayaObjects1= [];
gdjs.odaanimasyonCode.GDmert_9595ortayaObjects2= [];
gdjs.odaanimasyonCode.GDmert_9595ortayaObjects3= [];
gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects1= [];
gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects2= [];
gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects3= [];
gdjs.odaanimasyonCode.GDdialogue_9595boxObjects1= [];
gdjs.odaanimasyonCode.GDdialogue_9595boxObjects2= [];
gdjs.odaanimasyonCode.GDdialogue_9595boxObjects3= [];
gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1= [];
gdjs.odaanimasyonCode.GDdiyalog_9595textObjects2= [];
gdjs.odaanimasyonCode.GDdiyalog_9595textObjects3= [];
gdjs.odaanimasyonCode.GDpastaObjects1= [];
gdjs.odaanimasyonCode.GDpastaObjects2= [];
gdjs.odaanimasyonCode.GDpastaObjects3= [];
gdjs.odaanimasyonCode.GDisim_9595textObjects1= [];
gdjs.odaanimasyonCode.GDisim_9595textObjects2= [];
gdjs.odaanimasyonCode.GDisim_9595textObjects3= [];
gdjs.odaanimasyonCode.GDsiyahObjects1= [];
gdjs.odaanimasyonCode.GDsiyahObjects2= [];
gdjs.odaanimasyonCode.GDsiyahObjects3= [];


gdjs.odaanimasyonCode.eventsList0 = function(runtimeScene) {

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


};gdjs.odaanimasyonCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25237908);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.odaanimasyonCode.GDsiyahObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "süeda");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree6");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "pasta layer");
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("mertkapiya");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25240948);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyonCode.GDmertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mert_kapıya"), gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDmertObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDmertObjects1[i].getBehavior("Tween").addObjectPositionTween2("mertkapiya", (( gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects1[0].getPointX("Center")), (( gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects1[0].getPointY("Center")), "linear", 1.5, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("mertortaya");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25243276);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyonCode.GDmertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mert_ortaya"), gdjs.odaanimasyonCode.GDmert_9595ortayaObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyonCode.GDs_95252edaObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda_ortaya"), gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDmertObjects1[i].getBehavior("Tween").addObjectPositionTween2("mertortaya", (( gdjs.odaanimasyonCode.GDmert_9595ortayaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyonCode.GDmert_9595ortayaObjects1[0].getPointX("Center")), (( gdjs.odaanimasyonCode.GDmert_9595ortayaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyonCode.GDmert_9595ortayaObjects1[0].getPointY("Center")), "linear", 1.5, false);
}
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDs_95252edaObjects1[i].getBehavior("Tween").addObjectPositionTween2("mertortaya", (( gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects1[0].getPointX("Center")), (( gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects1[0].getPointY("Center")), "linear", 1.5, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("mertsaskin");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25246500);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyonCode.GDmertObjects1);
{for(var i = 0, len = gdjs.odaanimasyonCode.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDmertObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("mertmutlu");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25247412);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyonCode.GDmertObjects1);
{for(var i = 0, len = gdjs.odaanimasyonCode.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDmertObjects1[i].getBehavior("Animation").setAnimationIndex(3);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("suedamutlu");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25248300);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyonCode.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.odaanimasyonCode.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("suedasevgi");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25249436);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyonCode.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.odaanimasyonCode.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("mertduz");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25250404);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyonCode.GDmertObjects1);
{for(var i = 0, len = gdjs.odaanimasyonCode.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDmertObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("suedaduz");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25251548);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyonCode.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.odaanimasyonCode.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("pasta");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25252668);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.showLayer(runtimeScene, "pasta layer");
}
}

}


{


let isConditionTrue_0 = false;
{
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25254180);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.odaanimasyonCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.startFrom("oda");
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "typewriter");
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.dialogueTree.isRunning();
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.odaanimasyonCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25259836);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.odaanimasyonCode.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDdialogue_9595boxObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyonCode.GDmertObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.odaanimasyonCode.GDmertObjects1.length;i<l;++i) {
    if ( gdjs.odaanimasyonCode.GDmertObjects1[i].getBehavior("Tween").hasFinished("mertkapiya") ) {
        isConditionTrue_0 = true;
        gdjs.odaanimasyonCode.GDmertObjects1[k] = gdjs.odaanimasyonCode.GDmertObjects1[i];
        ++k;
    }
}
gdjs.odaanimasyonCode.GDmertObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25260988);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyonCode.GDs_95252edaObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "süeda");
}
{for(var i = 0, len = gdjs.odaanimasyonCode.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDs_95252edaObjects1[i].getBehavior("Tween").addObjectOpacityTween2("süeda giriş", 255, "easeInOutQuad", 1, false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyonCode.GDmertObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.odaanimasyonCode.GDmertObjects1.length;i<l;++i) {
    if ( gdjs.odaanimasyonCode.GDmertObjects1[i].getBehavior("Tween").hasFinished("mertortaya") ) {
        isConditionTrue_0 = true;
        gdjs.odaanimasyonCode.GDmertObjects1[k] = gdjs.odaanimasyonCode.GDmertObjects1[i];
        ++k;
    }
}
gdjs.odaanimasyonCode.GDmertObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25262756);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("speaker");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25264012);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.odaanimasyonCode.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.odaanimasyonCode.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.odaanimasyonCode.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0));
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.branchTitleHasBeenVisited("oda");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25265644);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "oda inceleme", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.odaanimasyonCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.odaanimasyonCode.GDarkaplanObjects1.length = 0;
gdjs.odaanimasyonCode.GDarkaplanObjects2.length = 0;
gdjs.odaanimasyonCode.GDarkaplanObjects3.length = 0;
gdjs.odaanimasyonCode.GDmertObjects1.length = 0;
gdjs.odaanimasyonCode.GDmertObjects2.length = 0;
gdjs.odaanimasyonCode.GDmertObjects3.length = 0;
gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects1.length = 0;
gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects2.length = 0;
gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects3.length = 0;
gdjs.odaanimasyonCode.GDs_95252edaObjects1.length = 0;
gdjs.odaanimasyonCode.GDs_95252edaObjects2.length = 0;
gdjs.odaanimasyonCode.GDs_95252edaObjects3.length = 0;
gdjs.odaanimasyonCode.GDmert_9595ortayaObjects1.length = 0;
gdjs.odaanimasyonCode.GDmert_9595ortayaObjects2.length = 0;
gdjs.odaanimasyonCode.GDmert_9595ortayaObjects3.length = 0;
gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects1.length = 0;
gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects2.length = 0;
gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects3.length = 0;
gdjs.odaanimasyonCode.GDdialogue_9595boxObjects1.length = 0;
gdjs.odaanimasyonCode.GDdialogue_9595boxObjects2.length = 0;
gdjs.odaanimasyonCode.GDdialogue_9595boxObjects3.length = 0;
gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.odaanimasyonCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.odaanimasyonCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.odaanimasyonCode.GDpastaObjects1.length = 0;
gdjs.odaanimasyonCode.GDpastaObjects2.length = 0;
gdjs.odaanimasyonCode.GDpastaObjects3.length = 0;
gdjs.odaanimasyonCode.GDisim_9595textObjects1.length = 0;
gdjs.odaanimasyonCode.GDisim_9595textObjects2.length = 0;
gdjs.odaanimasyonCode.GDisim_9595textObjects3.length = 0;
gdjs.odaanimasyonCode.GDsiyahObjects1.length = 0;
gdjs.odaanimasyonCode.GDsiyahObjects2.length = 0;
gdjs.odaanimasyonCode.GDsiyahObjects3.length = 0;

gdjs.odaanimasyonCode.eventsList1(runtimeScene);
gdjs.odaanimasyonCode.GDarkaplanObjects1.length = 0;
gdjs.odaanimasyonCode.GDarkaplanObjects2.length = 0;
gdjs.odaanimasyonCode.GDarkaplanObjects3.length = 0;
gdjs.odaanimasyonCode.GDmertObjects1.length = 0;
gdjs.odaanimasyonCode.GDmertObjects2.length = 0;
gdjs.odaanimasyonCode.GDmertObjects3.length = 0;
gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects1.length = 0;
gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects2.length = 0;
gdjs.odaanimasyonCode.GDmert_9595kap_95305yaObjects3.length = 0;
gdjs.odaanimasyonCode.GDs_95252edaObjects1.length = 0;
gdjs.odaanimasyonCode.GDs_95252edaObjects2.length = 0;
gdjs.odaanimasyonCode.GDs_95252edaObjects3.length = 0;
gdjs.odaanimasyonCode.GDmert_9595ortayaObjects1.length = 0;
gdjs.odaanimasyonCode.GDmert_9595ortayaObjects2.length = 0;
gdjs.odaanimasyonCode.GDmert_9595ortayaObjects3.length = 0;
gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects1.length = 0;
gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects2.length = 0;
gdjs.odaanimasyonCode.GDs_95252eda_9595ortayaObjects3.length = 0;
gdjs.odaanimasyonCode.GDdialogue_9595boxObjects1.length = 0;
gdjs.odaanimasyonCode.GDdialogue_9595boxObjects2.length = 0;
gdjs.odaanimasyonCode.GDdialogue_9595boxObjects3.length = 0;
gdjs.odaanimasyonCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.odaanimasyonCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.odaanimasyonCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.odaanimasyonCode.GDpastaObjects1.length = 0;
gdjs.odaanimasyonCode.GDpastaObjects2.length = 0;
gdjs.odaanimasyonCode.GDpastaObjects3.length = 0;
gdjs.odaanimasyonCode.GDisim_9595textObjects1.length = 0;
gdjs.odaanimasyonCode.GDisim_9595textObjects2.length = 0;
gdjs.odaanimasyonCode.GDisim_9595textObjects3.length = 0;
gdjs.odaanimasyonCode.GDsiyahObjects1.length = 0;
gdjs.odaanimasyonCode.GDsiyahObjects2.length = 0;
gdjs.odaanimasyonCode.GDsiyahObjects3.length = 0;


return;

}

gdjs['odaanimasyonCode'] = gdjs.odaanimasyonCode;
