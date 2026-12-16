import{i as o}from"./iframe-LvhQ-Ljz.js";import{H as b}from"./store-DKsz3VoY.js";import{P as v}from"./ProcessStepEditForm-BKHHXz4Z.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-__Qb4Itl.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BZrVQfng.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-FyuAAj0Z.js";import"./createLucideIcon-C_HGOirT.js";import"./scale-OY9EAXc0.js";import"./flask-conical-4G0be5yp.js";import"./square-pen-CEC5vFUC.js";import"./index-cp7TX12x.js";import"./index-BVSZ3BIk.js";import"./index-BmX17Zaj.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DZNjTfmu.js";import"./form-provider-D9LSk3RI.js";import"./numeric-defaults-Vreoz46H.js";import"./form-CvRIFL-S.js";import"./slot-Mi23Mh03.js";import"./useRender-DAlI6t-g.js";import"./useRenderElement-DWUvH-Wq.js";import"./index.esm-CjK11s5C.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Coh2riNy.js";import"./tooltip-core-Caaq1OTQ.js";import"./tooltip-BWFOq2CA.js";/* empty css                 */import"./overlay-anchored-Cr94Jp0Q.js";import"./TooltipProvider-D9Y8hDAG.js";import"./ReactStore-BamzmmU8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DjyAcbdF.js";import"./useIsoLayoutEffect-CdD0lDKr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-s0iSb3EB.js";import"./with-selector-TaRwhdYY.js";import"./FloatingRootStore-DjIRDxQS.js";import"./useOpenChangeComplete-33QetNxe.js";import"./useAnimationFrame-Dxj_AVRJ.js";import"./useOnMount-Dbjru2o-.js";import"./useTimeout-Csaq6gQA.js";import"./useTransitionStatus-DXd6SBNQ.js";import"./store-Cb8Jm9dM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CkF8og6z.js";import"./useBaseUiId-BjE6VLrH.js";import"./safePolygon-DF_QhJsj.js";import"./useFocus-DfnBcW_L.js";import"./usePopupHandleStore-Bm8BgKB-.js";import"./FloatingPortalLite-CLX1gsVW.js";import"./usePositioner-BnvtDyD_.js";import"./DirectionContext-DLF9lphr.js";import"./as-child-button-C-kke3X6.js";import"./overlay-events-DVIPtNex.js";/* empty css                            */import"./PopoverPopup-B4mlPbeO.js";import"./useButton-CdWcE-8X.js";import"./useTriggerFocusGuards-BT9TwDJV.js";import"./useOpenInteractionType-DZQsHJ1I.js";import"./useValueChanged-BBBvr8R_.js";import"./inertValue-CfV4F-mQ.js";import"./useTriggerSwitchTransition-Bi_1jayG.js";import"./useAnchoredPopupScrollLock-BiT16Cwq.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ByS932Y6.js";import"./PreviewCardPopup-CzOTEyx-.js";import"./use-group-length-CD6lUEj-.js";import"./circle-question-mark-JzVFF8_6.js";import"./triangle-alert-CL0v2fX4.js";import"./input-CoACd0RV.js";import"./field-presentation-BYegcnIQ.js";/* empty css                    */import"./textarea-autosize-Je69ZFH6.js";import"./textarea-autosize-w2Mi0NWB.js";import"./form-context-BYNRQany.js";import"./button-yun9_Yvu.js";import"./index-B8k91cqS.js";import"./Indicator-CNLkJPXN.js";import"./Button-CX2AsAut.js";import"./loader-circle-HQOAWOwb.js";import"./useReportStepDraft-KwthDu4C.js";import"./useTranslation-BCK_z8A8.js";import"./x-flZ6eQvQ.js";import"./check-CfCEo9-4.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
