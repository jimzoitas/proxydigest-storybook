import{i as o}from"./iframe-BhTdOXay.js";import{F as b}from"./store-3CJ6ggTX.js";import{P as v}from"./ProcessStepEditForm-BLRknuJ5.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-uCfKW-4t.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-59An8eav.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-tFrFw8pu.js";import"./createLucideIcon-CNLlmQGS.js";import"./scale-B1HKOCUy.js";import"./flask-conical-DpaahHPn.js";import"./square-pen-BdlfcIiU.js";import"./index-DtIZr7QH.js";import"./index-DzfwPJdV.js";import"./index-CMlDtfUH.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-D1OWlv-J.js";import"./form-provider-R7XeqXo-.js";import"./numeric-defaults-ob1_9KxY.js";import"./form-CJoSkLTH.js";import"./slot-Gb0_Ysq7.js";import"./useRender-DPFrHNgR.js";import"./useRenderElement-Bt62cZ9x.js";import"./index.esm-awcx5rBI.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DaduSnzP.js";import"./tooltip-core-kXkIMnB1.js";import"./tooltip-DC39MKgM.js";/* empty css                 */import"./overlay-anchored-CtUdkUUv.js";import"./TooltipProvider-DQ-pHRUR.js";import"./ReactStore-Cw2VHcQt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C80QYobX.js";import"./useIsoLayoutEffect-C9zIA7pC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BVEqcn9x.js";import"./with-selector-DG45o2oZ.js";import"./FloatingRootStore-Ck48OMQw.js";import"./useOpenChangeComplete-BRYPtP3k.js";import"./useAnimationFrame-Pw_rBXOU.js";import"./useOnMount-DhxQIUvQ.js";import"./useTimeout-Z6fnq025.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DYy0cioq.js";import"./store-CNSgobkO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CdE3VXAA.js";import"./useBaseUiId-EgZJ7mry.js";import"./safePolygon-2Cu5j1ul.js";import"./useFocus-C9mmEl9c.js";import"./usePopupHandleStore-CSpJo-8r.js";import"./FloatingPortalLite-DuWOgxci.js";import"./usePositioner-1uiI30TG.js";import"./DirectionContext-D4PhCBTN.js";import"./as-child-button-C44jYA9O.js";import"./overlay-events-DrIHnH8Q.js";/* empty css                            */import"./PopoverPopup-B8XpuQnB.js";import"./useButton-Ca47kTRb.js";import"./useTriggerFocusGuards-DGynlWKy.js";import"./useOpenInteractionType-DDMTQ3rG.js";import"./useValueChanged-DSZJ1gQS.js";import"./inertValue-DlDoBd2B.js";import"./useTriggerSwitchTransition-CHiA9Y2f.js";import"./useAnchoredPopupScrollLock-CoKh4zCa.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CQSg6Siy.js";import"./PreviewCardPopup-QVdFsUyU.js";import"./use-group-length-yAXaiClf.js";import"./circle-question-mark-CIvAeDGq.js";import"./triangle-alert-D53g6gY4.js";import"./input-DAmLFSuK.js";import"./field-presentation-Cqj6iN63.js";/* empty css                    */import"./textarea-autosize-D0nZWIOd.js";import"./textarea-autosize-DDJU76dV.js";import"./form-context-BWuUTIDQ.js";import"./button-DuGA3wcP.js";import"./index-B8k91cqS.js";import"./Indicator-l3FsVQrG.js";import"./Button-DBTuoguq.js";import"./loader-circle-D6PdVabT.js";import"./useReportStepDraft-BLbATLDC.js";import"./useTranslation-DI67iuQz.js";import"./x-CWHlucSh.js";import"./check-CDFeIyWf.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const pe=["Editable","Saving"];export{r as Editable,i as Saving,pe as __namedExportsOrder,ne as default};
