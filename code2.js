gdjs.intergalaktik_32marketCode = {};
gdjs.intergalaktik_32marketCode.localVariables = [];
gdjs.intergalaktik_32marketCode.idToCallbackMap = new Map();
gdjs.intergalaktik_32marketCode.GDmarket_9595backgroundObjects1= [];
gdjs.intergalaktik_32marketCode.GDmarket_9595backgroundObjects2= [];
gdjs.intergalaktik_32marketCode.GDmarket_9595backgroundObjects3= [];
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1= [];
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects2= [];
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects3= [];
gdjs.intergalaktik_32marketCode.GDdiyalogObjects1= [];
gdjs.intergalaktik_32marketCode.GDdiyalogObjects2= [];
gdjs.intergalaktik_32marketCode.GDdiyalogObjects3= [];
gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects1= [];
gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects2= [];
gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects3= [];
gdjs.intergalaktik_32marketCode.GDsiyahObjects1= [];
gdjs.intergalaktik_32marketCode.GDsiyahObjects2= [];
gdjs.intergalaktik_32marketCode.GDsiyahObjects3= [];
gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1= [];
gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects2= [];
gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects3= [];
gdjs.intergalaktik_32marketCode.GDnameObjects1= [];
gdjs.intergalaktik_32marketCode.GDnameObjects2= [];
gdjs.intergalaktik_32marketCode.GDnameObjects3= [];
gdjs.intergalaktik_32marketCode.GDkasiyerObjects1= [];
gdjs.intergalaktik_32marketCode.GDkasiyerObjects2= [];
gdjs.intergalaktik_32marketCode.GDkasiyerObjects3= [];
gdjs.intergalaktik_32marketCode.GDarrowObjects1= [];
gdjs.intergalaktik_32marketCode.GDarrowObjects2= [];
gdjs.intergalaktik_32marketCode.GDarrowObjects3= [];
gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1= [];
gdjs.intergalaktik_32marketCode.GDisim_9595textObjects2= [];
gdjs.intergalaktik_32marketCode.GDisim_9595textObjects3= [];


gdjs.intergalaktik_32marketCode.eventsList0 = function(runtimeScene) {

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


};gdjs.intergalaktik_32marketCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Süeda_yeşil_düz"), gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.intergalaktik_32marketCode.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_buton"), gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.intergalaktik_32marketCode.GDsiyahObjects1);
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDsiyahObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDsiyahObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDsiyahObjects1[i].getBehavior("Tween").addObjectOpacityTween2("sahne açılması", 0, "easeOutCirc", 1, false);
}
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "New dialogue tree");
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDdiyalogObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Süeda_yeşil_düz"), gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1);
gdjs.copyArray(runtimeScene.getObjects("siyah"), gdjs.intergalaktik_32marketCode.GDsiyahObjects1);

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
for (var i = 0, k = 0, l = gdjs.intergalaktik_32marketCode.GDsiyahObjects1.length;i<l;++i) {
    if ( gdjs.intergalaktik_32marketCode.GDsiyahObjects1[i].getBehavior("Opacity").getOpacity() == 0 ) {
        isConditionTrue_1 = true;
        gdjs.intergalaktik_32marketCode.GDsiyahObjects1[k] = gdjs.intergalaktik_32marketCode.GDsiyahObjects1[i];
        ++k;
    }
}
gdjs.intergalaktik_32marketCode.GDsiyahObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length;i<l;++i) {
    if ( !(gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[i].isVisible()) ) {
        isConditionTrue_1 = true;
        gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[k] = gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[i];
        ++k;
    }
}
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length = k;
}
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23914004);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1 */
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[i].getBehavior("Tween").addObjectOpacityTween2("müşteri gelişi", 255, "easeOutQuad", 1, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Süeda_yeşil_düz"), gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length;i<l;++i) {
    if ( gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[i].getBehavior("Tween").hasFinished("müşteri gelişi") ) {
        isConditionTrue_0 = true;
        gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[k] = gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1[i];
        ++k;
    }
}
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23915884);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog"), gdjs.intergalaktik_32marketCode.GDdiyalogObjects1);
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1);
{gdjs.dialogueTree.startFrom("Start");
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDdiyalogObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDdiyalogObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "typewriter");
}
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isRunning();
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("diyalog_text"), gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1);
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1[i].setBBText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.intergalaktik_32marketCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isCommandCalled("speaker");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23920284);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("isim_text"), gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1);
{for(var i = 0, len = gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1.length ;i < len;++i) {
    gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1[i].setBBText(gdjs.dialogueTree.getCommandParameter(0) + " " + gdjs.dialogueTree.getCommandParameter(1));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.branchTitleHasBeenVisited("Start");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23921820);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "un evreni", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.intergalaktik_32marketCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.intergalaktik_32marketCode.GDmarket_9595backgroundObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDmarket_9595backgroundObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDmarket_9595backgroundObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalogObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalogObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalogObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDsiyahObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDsiyahObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDsiyahObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDnameObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDnameObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDnameObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDkasiyerObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDkasiyerObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDkasiyerObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDarrowObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDarrowObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDarrowObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDisim_9595textObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDisim_9595textObjects3.length = 0;

gdjs.intergalaktik_32marketCode.eventsList1(runtimeScene);
gdjs.intergalaktik_32marketCode.GDmarket_9595backgroundObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDmarket_9595backgroundObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDmarket_9595backgroundObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDS_95252eda_9595ye_95351il_9595d_95252zObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalogObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalogObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalogObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595butonObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDsiyahObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDsiyahObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDsiyahObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDdiyalog_9595textObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDnameObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDnameObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDnameObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDkasiyerObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDkasiyerObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDkasiyerObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDarrowObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDarrowObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDarrowObjects3.length = 0;
gdjs.intergalaktik_32marketCode.GDisim_9595textObjects1.length = 0;
gdjs.intergalaktik_32marketCode.GDisim_9595textObjects2.length = 0;
gdjs.intergalaktik_32marketCode.GDisim_9595textObjects3.length = 0;


return;

}

gdjs['intergalaktik_32marketCode'] = gdjs.intergalaktik_32marketCode;
