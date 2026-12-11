import{i as o}from"./iframe-bx1BQzm6.js";import{F as b}from"./store-Cz8qWU2W.js";import{P as v}from"./ProcessStepEditForm-CsIXrpz9.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CnpiQYK3.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BiB7w72i.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-B6DwkNUV.js";import"./createLucideIcon-B-QvU1tI.js";import"./scale-DHlBhz30.js";import"./flask-conical-kQ2lC6I5.js";import"./square-pen-Cv1Jz277.js";import"./index-BlNnnc4A.js";import"./index-xTWx6iXD.js";import"./index-BxRpWlUK.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-C4p7lqpk.js";import"./form-provider-DDfv5VjN.js";import"./numeric-defaults-CN59OtHQ.js";import"./form-BGz03G-c.js";import"./slot-BgchImPt.js";import"./useRender-DbXroS5Q.js";import"./useRenderElement-D0oljFZp.js";import"./index.esm-zyoe6QW5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-C6fAnktN.js";import"./tooltip-core-D9AERpok.js";import"./tooltip-3GBByBe4.js";/* empty css                 */import"./overlay-anchored-CFYiJvZ4.js";import"./TooltipProvider-i7HhfSF0.js";import"./ReactStore-I97tKfGM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dnz53NAh.js";import"./useIsoLayoutEffect-9pcHsK5O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DFRUqh6P.js";import"./with-selector-CO1OmYH1.js";import"./FloatingRootStore-BzpfVwP3.js";import"./useOpenChangeComplete-CdV3QwN4.js";import"./useAnimationFrame-Dz6uLpnZ.js";import"./useOnMount-C6B4gTt3.js";import"./useTimeout-DYCiqA3v.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cj0FRuTx.js";import"./store-Ccrvqmow.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CNz25wvN.js";import"./useBaseUiId-BMeNzec2.js";import"./safePolygon-Hv1GYpXL.js";import"./useFocus-BrKcoAfA.js";import"./usePopupHandleStore-D8RzqS7n.js";import"./FloatingPortalLite-WHowzOpj.js";import"./usePositioner-Cl9DveIb.js";import"./DirectionContext-DwXBHn6f.js";import"./as-child-button-BQ8ugrl1.js";import"./overlay-events-B1zGF0RD.js";/* empty css                            */import"./PopoverPopup-B3z2hW8M.js";import"./useButton-Ba9Czrrh.js";import"./useTriggerFocusGuards-B2e0VOxV.js";import"./useOpenInteractionType-DGlPU9KK.js";import"./useValueChanged-CQ-tgJpf.js";import"./inertValue-D3Nmoc8f.js";import"./useTriggerSwitchTransition-CXC6GTMa.js";import"./useAnchoredPopupScrollLock-D2Jret7B.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B_vIj8Yh.js";import"./PreviewCardPopup-BJBPlH-9.js";import"./use-group-length-DkPhMSn-.js";import"./circle-question-mark-D6UElh_8.js";import"./triangle-alert-CSyZnkK7.js";import"./input-D6K8fHWC.js";import"./field-presentation-BCRXTqwV.js";/* empty css                    */import"./textarea-autosize-EHC8xP50.js";import"./textarea-autosize-CDDwGRG3.js";import"./form-context-DU_dcPD-.js";import"./button-BHHVwflt.js";import"./index-B8k91cqS.js";import"./Indicator-Cfq33yL3.js";import"./Button-Cba2JScv.js";import"./loader-circle-DmzFjDHV.js";import"./useReportStepDraft-DuwWQyVB.js";import"./useTranslation-CIIzysMc.js";import"./x-CQwJFxD4.js";import"./check-DosVc6EI.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
