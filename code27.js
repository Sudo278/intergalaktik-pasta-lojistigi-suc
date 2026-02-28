gdjs.lab_32son_32monologCode = {};
gdjs.lab_32son_32monologCode.localVariables = [];
gdjs.lab_32son_32monologCode.idToCallbackMap = new Map();
gdjs.lab_32son_32monologCode.GDlab_9595arkaplanObjects1= [];
gdjs.lab_32son_32monologCode.GDlab_9595arkaplanObjects2= [];
gdjs.lab_32son_32monologCode.GDlab_9595arkaplanObjects3= [];
gdjs.lab_32son_32monologCode.GDs_95252eda_9595_95246nl_95252kObjects1= [];
gdjs.lab_32son_32monologCode.GDs_95252eda_9595_95246nl_95252kObjects2= [];
gdjs.lab_32son_32monologCode.GDs_95252eda_9595_95246nl_95252kObjects3= [];
gdjs.lab_32son_32monologCode.GDmert_9595_95246nl_95252kObjects1= [];
gdjs.lab_32son_32monologCode.GDmert_9595_95246nl_95252kObjects2= [];
gdjs.lab_32son_32monologCode.GDmert_9595_95246nl_95252kObjects3= [];
gdjs.lab_32son_32monologCode.GDdiyalogObjects1= [];
gdjs.lab_32son_32monologCode.GDdiyalogObjects2= [];
gdjs.lab_32son_32monologCode.GDdiyalogObjects3= [];
gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1= [];
gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects2= [];
gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects3= [];
gdjs.lab_32son_32monologCode.GDisim_9595textObjects1= [];
gdjs.lab_32son_32monologCode.GDisim_9595textObjects2= [];
gdjs.lab_32son_32monologCode.GDisim_9595textObjects3= [];
gdjs.lab_32son_32monologCode.GDsiyahObjects1= [];
gdjs.lab_32son_32monologCode.GDsiyahObjects2= [];
gdjs.lab_32son_32monologCode.GDsiyahObjects3= [];
gdjs.lab_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595mutluObjects1= [];
gdjs.lab_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595mutluObjects2= [];
gdjs.lab_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595mutluObjects3= [];


gdjs.lab_32son_32monologCode.eventsList0 = function(runtimeScene) {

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


};gdjs.lab_32son_32monologCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.lab_32son_32monologCode.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.lab_32son_32monologCode.GDsiyahObjects1);
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDdiyalogObjects1[i].hide();
}
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree8");
}
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23500460);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.lab_32son_32monologCode.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.lab_32son_32monologCode.GDisim_9595textObjects1);
{gdjs.dialogueTree.startFrom("labsonmonolog");
}
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDdiyalogObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "typewriter");
}
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDisim_9595textObjects1[i].hide(false);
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
isConditionTrue_0 = gdjs.dialogueTree.isRunning();
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.lab_32son_32monologCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23505532);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.lab_32son_32monologCode.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDdiyalogObjects1[i].hide();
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23506556);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.lab_32son_32monologCode.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.lab_32son_32monologCode.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.lab_32son_32monologCode.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0) + " " + gdjs.dialogueTree.getCommandParameter(1) + " " + gdjs.dialogueTree.getCommandParameter(2));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.branchTitleHasBeenVisited("labsonmonolog");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23508140);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "orman giriş", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.lab_32son_32monologCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.lab_32son_32monologCode.GDlab_9595arkaplanObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDlab_9595arkaplanObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDlab_9595arkaplanObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595_95246nl_95252kObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595_95246nl_95252kObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595_95246nl_95252kObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDmert_9595_95246nl_95252kObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDmert_9595_95246nl_95252kObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDmert_9595_95246nl_95252kObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalogObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalogObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalogObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDisim_9595textObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDisim_9595textObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDisim_9595textObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDsiyahObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDsiyahObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDsiyahObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595mutluObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595mutluObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595mutluObjects3.length = 0;

gdjs.lab_32son_32monologCode.eventsList1(runtimeScene);
gdjs.lab_32son_32monologCode.GDlab_9595arkaplanObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDlab_9595arkaplanObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDlab_9595arkaplanObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595_95246nl_95252kObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595_95246nl_95252kObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595_95246nl_95252kObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDmert_9595_95246nl_95252kObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDmert_9595_95246nl_95252kObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDmert_9595_95246nl_95252kObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalogObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalogObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalogObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDisim_9595textObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDisim_9595textObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDisim_9595textObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDsiyahObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDsiyahObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDsiyahObjects3.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595mutluObjects1.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595mutluObjects2.length = 0;
gdjs.lab_32son_32monologCode.GDs_95252eda_9595ye_95351il_9595mutluObjects3.length = 0;


return;

}

gdjs['lab_32son_32monologCode'] = gdjs.lab_32son_32monologCode;
