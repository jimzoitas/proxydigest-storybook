import{i as o}from"./iframe-BsWaDHqt.js";import{H as b}from"./store-Z7TopbTH.js";import{P as v}from"./ProcessStepEditForm-C379oPwE.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CSFEu19h.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-y1BVbk6H.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bix9Yv3h.js";import"./createLucideIcon-BwWV958F.js";import"./scale-Otj5PJNT.js";import"./flask-conical-BFG20fNr.js";import"./square-pen-rHmrNAyh.js";import"./index-Dpeu1R_6.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-TrBlUiIX.js";import"./form-provider-NwLCQVB3.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-Ds757juW.js";import"./slot-BVJbOfSe.js";import"./useRender-CK7ouiCC.js";import"./useRenderElement-CvKsBIkS.js";import"./index.esm-Byg7qJLx.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BqmYryxC.js";import"./tooltip-core-DEQtrMOu.js";import"./tooltip-DPp55mlx.js";/* empty css                 */import"./overlay-anchored-BE6CyFPT.js";import"./TooltipProvider-DrVKTXAq.js";import"./ReactStore-BZREs-q4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DuLMboct.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./useAnimationFrame-Cho3v70D.js";import"./useOnMount-80rbhp9Y.js";import"./useTimeout-P-2zoOBN.js";import"./useTransitionStatus-D8NKz7cX.js";import"./store-CDd-jmt-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C9f1SXAP.js";import"./useBaseUiId-DBUiQmlb.js";import"./safePolygon-BfUCPz2V.js";import"./useFocus-DlhggLb5.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./FloatingPortalLite-CWv7SJL4.js";import"./usePositioner-UbG21dYw.js";import"./DirectionContext-BntDsCmm.js";import"./as-child-button-DEIPlSWz.js";import"./overlay-events-kHXsfohN.js";/* empty css                            */import"./PopoverPopup-BZEuB2eL.js";import"./useButton-CSbK7IT3.js";import"./useTriggerFocusGuards-BIVFRsnt.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./useValueChanged-Coqvi3_Q.js";import"./inertValue-luyojy8A.js";import"./useTriggerSwitchTransition-wNZG1PAF.js";import"./useAnchoredPopupScrollLock-DdkZOW0v.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CxH35gsu.js";import"./PreviewCardPopup-BekGOHQL.js";import"./use-group-length-y44E6DHu.js";import"./circle-question-mark-CTjEa195.js";import"./triangle-alert-CCUBawVQ.js";import"./input-CiswKVps.js";import"./field-presentation-DxRf8xOz.js";/* empty css                    */import"./textarea-autosize-BLoU5W19.js";import"./textarea-autosize-dhENRX5M.js";import"./form-context-DDqAdbq5.js";import"./button-BI5PFq43.js";import"./index-B8k91cqS.js";import"./Indicator-BegOHyIk.js";import"./Button-BN6Edcgj.js";import"./loader-circle-D8zYGmHq.js";import"./useReportStepDraft-aVFGFF4z.js";import"./useTranslation-BTCJqoWu.js";import"./x-BH94DT2E.js";import"./check-Cj_xftQU.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
