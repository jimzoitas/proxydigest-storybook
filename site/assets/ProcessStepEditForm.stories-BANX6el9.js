import{i as o}from"./iframe-DEU6feR7.js";import{H as b}from"./store-B3z5V1-L.js";import{P as v}from"./ProcessStepEditForm-udKZwc_O.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DW7oXF9F.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Co9ACb2-.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CCir9bRQ.js";import"./createLucideIcon-BWTJZ1Gi.js";import"./scale-CxoX7yjY.js";import"./flask-conical-7Ebeho_S.js";import"./square-pen-cCgG-YZm.js";import"./index-BdxQb8yR.js";import"./index-BhTKgOFO.js";import"./index-ClDh2sqE.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-1P4uOR2Q.js";import"./form-provider-C_pzHZTV.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-CwvmYgpO.js";import"./slot-DRXmz2JE.js";import"./useRender-B8yt_rVq.js";import"./useRenderElement-BkwgBjv5.js";import"./index.esm-BvnLXwN4.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-D8rf0-oH.js";import"./tooltip-core-BBeli7zp.js";import"./tooltip-Dc_VuViW.js";/* empty css                 */import"./overlay-anchored-D3Ye2QGr.js";import"./TooltipProvider-DiV8j4_e.js";import"./ReactStore-m4hFJkwo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-By99HkhO.js";import"./useIsoLayoutEffect-eFirgy1f.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CZnoxNM6.js";import"./with-selector-oBD7t6M3.js";import"./FloatingRootStore-BplwVm67.js";import"./useOpenChangeComplete-BU5jD-gp.js";import"./useAnimationFrame-DpZaAVFN.js";import"./useOnMount-BTQSj1vw.js";import"./useTimeout-BK4yzbXL.js";import"./useTransitionStatus-DId1IvSK.js";import"./store-Bddl6mZE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D9Z_UHGo.js";import"./useBaseUiId-CQKxJGPl.js";import"./safePolygon-DowsUfG4.js";import"./useFocus-LBq6XVRl.js";import"./usePopupHandleStore-C5w3HJGQ.js";import"./FloatingPortalLite-BwNgVSpq.js";import"./usePositioner-BwnjFPP8.js";import"./DirectionContext-DcBZpP7w.js";import"./as-child-button-CGDEOOkb.js";import"./overlay-events-CjY9gDdt.js";/* empty css                            */import"./PopoverPopup-DCMM0obU.js";import"./useButton-D0JKX7xW.js";import"./useTriggerFocusGuards-Ds_QhdBH.js";import"./useOpenInteractionType-UZayOyL5.js";import"./useValueChanged-BL5XN7TM.js";import"./inertValue-Bqx8g4DU.js";import"./useTriggerSwitchTransition-DddBwnwN.js";import"./useAnchoredPopupScrollLock-CKneUYSC.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-YKn-vOBb.js";import"./PreviewCardPopup-CSKbHtxl.js";import"./use-group-length-DDVR2jUw.js";import"./circle-question-mark-AGbuUk-l.js";import"./triangle-alert-CuswWY3R.js";import"./input-Dc0jG1WN.js";import"./field-presentation-vbV_Y25V.js";/* empty css                    */import"./textarea-autosize-B7_pFnBt.js";import"./textarea-autosize-BLr8EZgq.js";import"./form-context-Cw0Yf6HJ.js";import"./button-CwlFlhWy.js";import"./index-B8k91cqS.js";import"./Indicator-DH0TNpPd.js";import"./Button-DnB8FwQv.js";import"./loader-circle-Co85YF5g.js";import"./useReportStepDraft-DUGhJGPx.js";import"./useTranslation-BL3HDw0A.js";import"./x-ClgjhVfN.js";import"./check-DPRPHTzp.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const save = canvas.getByRole("button", {
      name: i18n.t("formula:processStep.saveAriaLabel")
    });
    const cancel = canvas.getByRole("button", {
      name: i18n.t("formula:processStep.cancelAriaLabel")
    });
    await expect(save).toHaveClass("pf-button--icon-small");
    await expect(cancel).toHaveAttribute("type", "button");
    const input = canvas.getByLabelText(i18n.t("formula:processStep.stepNameLabel"));
    await userEvent.clear(input);
    await userEvent.type(input, "Mix slowly");
    await waitFor(() => expect(getCurrentStoryStore().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0));
    await userEvent.click(save);
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledWith({
      id: "73",
      name: "Mix slowly",
      description: "Combine until smooth."
    }));
    await userEvent.click(cancel);
    await expect(args.onCancel).toHaveBeenCalledOnce();
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", {
      name: i18n.t("formula:processStep.saveAriaLabel")
    })).toBeDisabled();
    await expect(canvas.getByRole("button", {
      name: i18n.t("formula:processStep.cancelAriaLabel")
    })).toBeDisabled();
    await expect(canvas.getByLabelText(i18n.t("formula:processStep.stepNameLabel"))).toBeDisabled();
  }
}`,...i.parameters?.docs?.source}}};const ne=["Editable","Saving"];export{r as Editable,i as Saving,ne as __namedExportsOrder,ie as default};
