import{i as o}from"./iframe-C4V9yRnO.js";import{H as b}from"./store-JgXLwXD3.js";import{P as v}from"./ProcessStepEditForm-ClcA5QU_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BbQ3aMoq.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-2pYm0Loz.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DLP2ZcrH.js";import"./createLucideIcon-DZwQi5_d.js";import"./scale-DH4L71ex.js";import"./flask-conical-UJSqRdnO.js";import"./square-pen-COncMcLl.js";import"./index-3k4XF0LC.js";import"./index-CFIP3LCa.js";import"./index-Cx6cGbhr.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CDGXeaVJ.js";import"./form-provider-DrwgZqUb.js";import"./numeric-defaults-C4vUe1JI.js";import"./form-DXt1wuIl.js";import"./slot-CKFn18-b.js";import"./useRender-DWUVDDdM.js";import"./useRenderElement-FEQBGL5D.js";import"./index.esm-BF8DZ4a4.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-kmHtVmzT.js";import"./tooltip-core-wx32FTFc.js";import"./tooltip-Bh9rxmIc.js";/* empty css                 */import"./overlay-anchored-CaJTdsl6.js";import"./TooltipProvider-u40Ki0PR.js";import"./ReactStore-Dzi2Supb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BkO3B60O.js";import"./useIsoLayoutEffect-B28sS3cI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-52KSVElc.js";import"./with-selector-XGnYtpro.js";import"./FloatingRootStore-JnUW8WPs.js";import"./useOpenChangeComplete-BeQb96bu.js";import"./useAnimationFrame-o2qo8exw.js";import"./useOnMount-DvDvUKAs.js";import"./useTimeout-2Dq8fKRL.js";import"./useTransitionStatus-DTQV8O5s.js";import"./store-Dzn1r6Cz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-GnOBNLFW.js";import"./useBaseUiId-Dezkdn4m.js";import"./safePolygon-CeRbI8po.js";import"./useFocus-nX8G6yHI.js";import"./usePopupHandleStore-9j5dnaMP.js";import"./FloatingPortalLite-7vfjWydI.js";import"./usePositioner-BZg9rt6R.js";import"./DirectionContext-BfpfRhh6.js";import"./as-child-button-DVIT3tda.js";import"./overlay-events-BVxotUJd.js";/* empty css                            */import"./PopoverPopup-DBXkSHV7.js";import"./useButton-f5UCe-Ac.js";import"./useTriggerFocusGuards-ydBEGwxs.js";import"./useOpenInteractionType-P-H-hwIo.js";import"./useValueChanged-C4xodncD.js";import"./inertValue-BR4sSMBf.js";import"./useTriggerSwitchTransition-CFFAqNNO.js";import"./useAnchoredPopupScrollLock-B3dZpOlk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DwtZHv33.js";import"./PreviewCardPopup-B7VEynL2.js";import"./use-group-length-ERSUCEWr.js";import"./circle-question-mark-Bh5rJ4cD.js";import"./triangle-alert-CRtqIVSt.js";import"./input-CB5J5cZa.js";import"./field-presentation-B_j4X3Mp.js";/* empty css                    */import"./textarea-autosize-BXHt4sl0.js";import"./textarea-autosize-DL45SMm1.js";import"./form-context-Dw9ijwLq.js";import"./button-Bk7aW7NX.js";import"./index-B8k91cqS.js";import"./Indicator-GsKEfGIn.js";import"./Button-B7PYrla4.js";import"./loader-circle-DzBu7xcs.js";import"./useReportStepDraft-BQQeZeP2.js";import"./useTranslation-hO19uZ_D.js";import"./x-D5SnrpmM.js";import"./check-B4JW2pEm.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
