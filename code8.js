gdjs.teknoloji_32evreni2Code = {};
gdjs.teknoloji_32evreni2Code.localVariables = [];
gdjs.teknoloji_32evreni2Code.idToCallbackMap = new Map();
gdjs.teknoloji_32evreni2Code.GDkablo_95951Objects1= [];
gdjs.teknoloji_32evreni2Code.GDkablo_95951Objects2= [];
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1= [];
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects2= [];
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1= [];
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects2= [];
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1= [];
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects2= [];
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1= [];
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects2= [];
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1= [];
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects2= [];
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1= [];
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects2= [];
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1= [];
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects2= [];
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1= [];
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects2= [];
gdjs.teknoloji_32evreni2Code.GDKabloObjects1= [];
gdjs.teknoloji_32evreni2Code.GDKabloObjects2= [];
gdjs.teknoloji_32evreni2Code.GDtebrikObjects1= [];
gdjs.teknoloji_32evreni2Code.GDtebrikObjects2= [];
gdjs.teknoloji_32evreni2Code.GDtask_9595textObjects1= [];
gdjs.teknoloji_32evreni2Code.GDtask_9595textObjects2= [];


gdjs.teknoloji_32evreni2Code.mapOfGDgdjs_9546teknoloji_959532evreni2Code_9546GDba_959595351lang_959595305_959595231_95959595k_959595305rm_959595305z_959595305Objects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDba_959595351lang_959595305_959595231_95959595sar_959595305Objects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDba_959595351lang_959595305_959595231_95959595pembeObjects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDba_959595351lang_959595305_959595231_95959595maviObjects1Objects = Hashtable.newFrom({"başlangıç_kırmızı": gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1, "başlangıç_sarı": gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1, "başlangıç_pembe": gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1, "başlangıç_mavi": gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1});
gdjs.teknoloji_32evreni2Code.mapOfGDgdjs_9546teknoloji_959532evreni2Code_9546GDKabloObjects1Objects = Hashtable.newFrom({"Kablo": gdjs.teknoloji_32evreni2Code.GDKabloObjects1});
gdjs.teknoloji_32evreni2Code.mapOfGDgdjs_9546teknoloji_959532evreni2Code_9546GDbiti_959595351_95959595k_959595305rm_959595305z_959595305Objects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDbiti_959595351_95959595maviObjects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDbiti_959595351_95959595sar_959595305Objects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDbiti_959595351_95959595pembeObjects1Objects = Hashtable.newFrom({"bitiş_kırmızı": gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1, "bitiş_mavi": gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1, "bitiş_sarı": gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1, "bitiş_pembe": gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1});
gdjs.teknoloji_32evreni2Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Kablo"), gdjs.teknoloji_32evreni2Code.GDKabloObjects1);
gdjs.copyArray(runtimeScene.getObjects("bitiş_kırmızı"), gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1);
gdjs.copyArray(runtimeScene.getObjects("bitiş_mavi"), gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1);
gdjs.copyArray(runtimeScene.getObjects("bitiş_pembe"), gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1);
gdjs.copyArray(runtimeScene.getObjects("bitiş_sarı"), gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.teknoloji_32evreni2Code.mapOfGDgdjs_9546teknoloji_959532evreni2Code_9546GDbiti_959595351_95959595k_959595305rm_959595305z_959595305Objects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDbiti_959595351_95959595maviObjects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDbiti_959595351_95959595sar_959595305Objects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDbiti_959595351_95959595pembeObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length;i<l;++i) {
    if ( gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariableString(gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariables().getFromIndex(2)) == (gdjs.RuntimeObject.getVariableString(((gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1.length === 0 ) ? ((gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1.length === 0 ) ? ((gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1.length === 0 ) ? ((gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1[0].getVariables()) : gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1[0].getVariables()) : gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1[0].getVariables()) : gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1[0].getVariables()).get("Renk"))) ) {
        isConditionTrue_0 = true;
        gdjs.teknoloji_32evreni2Code.GDKabloObjects1[k] = gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i];
        ++k;
    }
}
gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24668084);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.teknoloji_32evreni2Code.GDKabloObjects1 */
/* Reuse gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1 */
/* Reuse gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1 */
/* Reuse gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1 */
/* Reuse gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(2).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariables().getFromIndex(0)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariables().getFromIndex(1)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getPointX("")), (gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getPointY("")), (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1.length === 0 ) ? 0 :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1[0].getCenterXInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1[0].getCenterXInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1[0].getCenterXInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1[0].getCenterXInScene()), (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1.length === 0 ) ? 0 :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1[0].getCenterYInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1[0].getCenterYInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1[0].getCenterYInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1[0].getCenterYInScene())));
}
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getBehavior("Resizable").setWidth(gdjs.evtTools.common.distanceBetweenPositions((gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getPointX("")), (gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getPointY("")), (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1.length === 0 ) ? 0 :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1[0].getCenterXInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1[0].getCenterXInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1[0].getCenterXInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1[0].getCenterXInScene()), (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1.length === 0 ) ? 0 :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1[0].getCenterYInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1[0].getCenterYInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1[0].getCenterYInScene()) :gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1[0].getCenterYInScene())));
}
}
}

}


};gdjs.teknoloji_32evreni2Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Kablo"), gdjs.teknoloji_32evreni2Code.GDKabloObjects1);
gdjs.copyArray(runtimeScene.getObjects("tebrik"), gdjs.teknoloji_32evreni2Code.GDtebrikObjects1);
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDtebrikObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDtebrikObjects1[i].hide();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariables().getFromIndex(1)).setBoolean(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("başlangıç_kırmızı"), gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1);
gdjs.copyArray(runtimeScene.getObjects("başlangıç_mavi"), gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1);
gdjs.copyArray(runtimeScene.getObjects("başlangıç_pembe"), gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1);
gdjs.copyArray(runtimeScene.getObjects("başlangıç_sarı"), gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.teknoloji_32evreni2Code.mapOfGDgdjs_9546teknoloji_959532evreni2Code_9546GDba_959595351lang_959595305_959595231_95959595k_959595305rm_959595305z_959595305Objects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDba_959595351lang_959595305_959595231_95959595sar_959595305Objects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDba_959595351lang_959595305_959595231_95959595pembeObjects1ObjectsGDgdjs_9546teknoloji_959532evreni2Code_9546GDba_959595351lang_959595305_959595231_95959595maviObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24659068);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1 */
/* Reuse gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1 */
/* Reuse gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1 */
/* Reuse gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1 */
gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length = 0;

{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.teknoloji_32evreni2Code.mapOfGDgdjs_9546teknoloji_959532evreni2Code_9546GDKabloObjects1Objects, (( gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1.length === 0 ) ? 0 :gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1[0].getPointX("")) :gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1[0].getPointX("")) :gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1[0].getPointX("")) :gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1[0].getPointX("")), (( gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1.length === 0 ) ? (( gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1.length === 0 ) ? 0 :gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1[0].getPointY("")) :gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1[0].getPointY("")) :gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1[0].getPointY("")) :gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getBehavior("Animation").setAnimationName((gdjs.RuntimeObject.getVariableString(((gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1.length === 0 ) ? ((gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1.length === 0 ) ? ((gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1.length === 0 ) ? ((gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1[0].getVariables()) : gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1[0].getVariables()) : gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1[0].getVariables()) : gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1[0].getVariables()).get("Renk"))));
}
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1[i].getVariables().get("Renk")).setString((gdjs.RuntimeObject.getVariableString(gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1[i].getVariables().get("Renk"))));
}
for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1[i].getVariables().get("Renk")).setString((gdjs.RuntimeObject.getVariableString(gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1[i].getVariables().get("Renk"))));
}
for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1[i].getVariables().get("Renk")).setString((gdjs.RuntimeObject.getVariableString(gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1[i].getVariables().get("Renk"))));
}
for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1[i].getVariables().get("Renk")).setString((gdjs.RuntimeObject.getVariableString(gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1[i].getVariables().get("Renk"))));
}
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariables().getFromIndex(1)).setBoolean(false);
}
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].returnVariable(gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariables().getFromIndex(2)).setString((gdjs.RuntimeObject.getVariableString(((gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1.length === 0 ) ? ((gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1.length === 0 ) ? ((gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1.length === 0 ) ? ((gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1[0].getVariables()) : gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1[0].getVariables()) : gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1[0].getVariables()) : gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1[0].getVariables()).get("Renk"))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Kablo"), gdjs.teknoloji_32evreni2Code.GDKabloObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length;i<l;++i) {
    if ( gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariableBoolean(gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.teknoloji_32evreni2Code.GDKabloObjects1[k] = gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i];
        ++k;
    }
}
gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length;i<l;++i) {
    if ( gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariableBoolean(gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getVariables().getFromIndex(1), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.teknoloji_32evreni2Code.GDKabloObjects1[k] = gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i];
        ++k;
    }
}
gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.teknoloji_32evreni2Code.GDKabloObjects1 */
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getBehavior("Resizable").setWidth(gdjs.evtTools.common.distanceBetweenPositions((gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getPointX("")), (gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getPointY("")), gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)));
}
}
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].setAngle(gdjs.evtTools.common.angleBetweenPositions((gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getPointX("")), (gdjs.teknoloji_32evreni2Code.GDKabloObjects1[i].getPointY("")), gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)));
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
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.teknoloji_32evreni2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24672172);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("tebrik"), gdjs.teknoloji_32evreni2Code.GDtebrikObjects1);
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDtebrikObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDtebrikObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "teknolojimonologueson4", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("task_text"), gdjs.teknoloji_32evreni2Code.GDtask_9595textObjects1);
{for(var i = 0, len = gdjs.teknoloji_32evreni2Code.GDtask_9595textObjects1.length ;i < len;++i) {
    gdjs.teknoloji_32evreni2Code.GDtask_9595textObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))));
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

gdjs.teknoloji_32evreni2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.teknoloji_32evreni2Code.GDkablo_95951Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDkablo_95951Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDKabloObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDtebrikObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDtebrikObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDtask_9595textObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDtask_9595textObjects2.length = 0;

gdjs.teknoloji_32evreni2Code.eventsList1(runtimeScene);
gdjs.teknoloji_32evreni2Code.GDkablo_95951Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDkablo_95951Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595k_95305rm_95305z_95305Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595sar_95305Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595pembeObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDba_95351lang_95305_95231_9595maviObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595k_95305rm_95305z_95305Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595maviObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595sar_95305Objects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDbiti_95351_9595pembeObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDKabloObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDKabloObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDtebrikObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDtebrikObjects2.length = 0;
gdjs.teknoloji_32evreni2Code.GDtask_9595textObjects1.length = 0;
gdjs.teknoloji_32evreni2Code.GDtask_9595textObjects2.length = 0;


return;

}

gdjs['teknoloji_32evreni2Code'] = gdjs.teknoloji_32evreni2Code;
