gdjs.odaanimasyon2Code = {};
gdjs.odaanimasyon2Code.localVariables = [];
gdjs.odaanimasyon2Code.idToCallbackMap = new Map();
gdjs.odaanimasyon2Code.GDarkaplanObjects1= [];
gdjs.odaanimasyon2Code.GDarkaplanObjects2= [];
gdjs.odaanimasyon2Code.GDarkaplanObjects3= [];
gdjs.odaanimasyon2Code.GDmertObjects1= [];
gdjs.odaanimasyon2Code.GDmertObjects2= [];
gdjs.odaanimasyon2Code.GDmertObjects3= [];
gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects1= [];
gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects2= [];
gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects3= [];
gdjs.odaanimasyon2Code.GDs_95252edaObjects1= [];
gdjs.odaanimasyon2Code.GDs_95252edaObjects2= [];
gdjs.odaanimasyon2Code.GDs_95252edaObjects3= [];
gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects1= [];
gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects2= [];
gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects3= [];
gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects1= [];
gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects2= [];
gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects3= [];
gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects1= [];
gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects2= [];
gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects3= [];
gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1= [];
gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects2= [];
gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects3= [];
gdjs.odaanimasyon2Code.GDpastaObjects1= [];
gdjs.odaanimasyon2Code.GDpastaObjects2= [];
gdjs.odaanimasyon2Code.GDpastaObjects3= [];
gdjs.odaanimasyon2Code.GDisim_9595textObjects1= [];
gdjs.odaanimasyon2Code.GDisim_9595textObjects2= [];
gdjs.odaanimasyon2Code.GDisim_9595textObjects3= [];
gdjs.odaanimasyon2Code.GDsiyahObjects1= [];
gdjs.odaanimasyon2Code.GDsiyahObjects2= [];
gdjs.odaanimasyon2Code.GDsiyahObjects3= [];


gdjs.odaanimasyon2Code.eventsList0 = function(runtimeScene) {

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


};gdjs.odaanimasyon2Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23897796);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.odaanimasyon2Code.GDsiyahObjects1);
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
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25337388);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyon2Code.GDmertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mert_kapıya"), gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDmertObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDmertObjects1[i].getBehavior("Tween").addObjectPositionTween2("mertkapiya", (( gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects1[0].getPointX("Center")), (( gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects1[0].getPointY("Center")), "linear", 1.5, false);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25339716);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyon2Code.GDmertObjects1);
gdjs.copyArray(runtimeScene.getObjects("mert_ortaya"), gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyon2Code.GDs_95252edaObjects1);
gdjs.copyArray(runtimeScene.getObjects("süeda_ortaya"), gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDmertObjects1[i].getBehavior("Tween").addObjectPositionTween2("mertortaya", (( gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects1[0].getPointX("Center")), (( gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects1[0].getPointY("Center")), "linear", 1.5, false);
}
}
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDs_95252edaObjects1[i].getBehavior("Tween").addObjectPositionTween2("mertortaya", (( gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects1[0].getPointX("Center")), (( gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects1.length === 0 ) ? 0 :gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects1[0].getPointY("Center")), "linear", 1.5, false);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25342940);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyon2Code.GDmertObjects1);
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDmertObjects1[i].getBehavior("Animation").setAnimationIndex(2);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25343852);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyon2Code.GDmertObjects1);
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDmertObjects1[i].getBehavior("Animation").setAnimationIndex(3);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25344740);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyon2Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(1);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25346004);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyon2Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(2);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25347052);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyon2Code.GDmertObjects1);
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDmertObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDmertObjects1[i].getBehavior("Animation").setAnimationIndex(1);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25348116);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyon2Code.GDs_95252edaObjects1);
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDs_95252edaObjects1[i].getBehavior("Animation").setAnimationIndex(0);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25349236);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25350748);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "diyalog");
}
{gdjs.dialogueTree.startFrom("oda");
}
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.odaanimasyon2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25356404);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dialogue_box"), gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyon2Code.GDmertObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.odaanimasyon2Code.GDmertObjects1.length;i<l;++i) {
    if ( gdjs.odaanimasyon2Code.GDmertObjects1[i].getBehavior("Tween").hasFinished("mertkapiya") ) {
        isConditionTrue_0 = true;
        gdjs.odaanimasyon2Code.GDmertObjects1[k] = gdjs.odaanimasyon2Code.GDmertObjects1[i];
        ++k;
    }
}
gdjs.odaanimasyon2Code.GDmertObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25357556);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("süeda"), gdjs.odaanimasyon2Code.GDs_95252edaObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "süeda");
}
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDs_95252edaObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDs_95252edaObjects1[i].getBehavior("Tween").addObjectOpacityTween2("süeda giriş", 255, "easeInOutQuad", 1, false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("mert"), gdjs.odaanimasyon2Code.GDmertObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.odaanimasyon2Code.GDmertObjects1.length;i<l;++i) {
    if ( gdjs.odaanimasyon2Code.GDmertObjects1[i].getBehavior("Tween").hasFinished("mertortaya") ) {
        isConditionTrue_0 = true;
        gdjs.odaanimasyon2Code.GDmertObjects1[k] = gdjs.odaanimasyon2Code.GDmertObjects1[i];
        ++k;
    }
}
gdjs.odaanimasyon2Code.GDmertObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25359324);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25360580);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.odaanimasyon2Code.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.odaanimasyon2Code.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.odaanimasyon2Code.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0));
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(25362212);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "oda inceleme2", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.odaanimasyon2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.odaanimasyon2Code.GDarkaplanObjects1.length = 0;
gdjs.odaanimasyon2Code.GDarkaplanObjects2.length = 0;
gdjs.odaanimasyon2Code.GDarkaplanObjects3.length = 0;
gdjs.odaanimasyon2Code.GDmertObjects1.length = 0;
gdjs.odaanimasyon2Code.GDmertObjects2.length = 0;
gdjs.odaanimasyon2Code.GDmertObjects3.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDs_95252edaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDs_95252edaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDs_95252edaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.odaanimasyon2Code.GDpastaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDpastaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDpastaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDisim_9595textObjects1.length = 0;
gdjs.odaanimasyon2Code.GDisim_9595textObjects2.length = 0;
gdjs.odaanimasyon2Code.GDisim_9595textObjects3.length = 0;
gdjs.odaanimasyon2Code.GDsiyahObjects1.length = 0;
gdjs.odaanimasyon2Code.GDsiyahObjects2.length = 0;
gdjs.odaanimasyon2Code.GDsiyahObjects3.length = 0;

gdjs.odaanimasyon2Code.eventsList1(runtimeScene);
gdjs.odaanimasyon2Code.GDarkaplanObjects1.length = 0;
gdjs.odaanimasyon2Code.GDarkaplanObjects2.length = 0;
gdjs.odaanimasyon2Code.GDarkaplanObjects3.length = 0;
gdjs.odaanimasyon2Code.GDmertObjects1.length = 0;
gdjs.odaanimasyon2Code.GDmertObjects2.length = 0;
gdjs.odaanimasyon2Code.GDmertObjects3.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595kap_95305yaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDs_95252edaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDs_95252edaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDs_95252edaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDmert_9595ortayaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDs_95252eda_9595ortayaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects1.length = 0;
gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects2.length = 0;
gdjs.odaanimasyon2Code.GDdialogue_9595boxObjects3.length = 0;
gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects1.length = 0;
gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects2.length = 0;
gdjs.odaanimasyon2Code.GDdiyalog_9595textObjects3.length = 0;
gdjs.odaanimasyon2Code.GDpastaObjects1.length = 0;
gdjs.odaanimasyon2Code.GDpastaObjects2.length = 0;
gdjs.odaanimasyon2Code.GDpastaObjects3.length = 0;
gdjs.odaanimasyon2Code.GDisim_9595textObjects1.length = 0;
gdjs.odaanimasyon2Code.GDisim_9595textObjects2.length = 0;
gdjs.odaanimasyon2Code.GDisim_9595textObjects3.length = 0;
gdjs.odaanimasyon2Code.GDsiyahObjects1.length = 0;
gdjs.odaanimasyon2Code.GDsiyahObjects2.length = 0;
gdjs.odaanimasyon2Code.GDsiyahObjects3.length = 0;


return;

}

gdjs['odaanimasyon2Code'] = gdjs.odaanimasyon2Code;
