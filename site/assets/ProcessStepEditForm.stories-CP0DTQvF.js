import{i as o}from"./iframe-BoKmal37.js";import{H as b}from"./store-C0J1AL_m.js";import{P as v}from"./ProcessStepEditForm-CD7HO5bJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DFQa_F61.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-MRLZOKaz.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DEWG3dXN.js";import"./createLucideIcon-DGnR6i5e.js";import"./scale-Dk0Bhp-P.js";import"./flask-conical-DMkCpg1Q.js";import"./square-pen-Byu2sl17.js";import"./index-DXgBvtSB.js";import"./index-CjAr7QnP.js";import"./index-BHd8oUH9.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BxBroiGR.js";import"./form-provider-Ba3lJ6zx.js";import"./numeric-defaults-Cin2B-GS.js";import"./form-95UoPD77.js";import"./slot-By_Q2vuH.js";import"./useRender-BYbPOVf9.js";import"./useRenderElement--7wbqivH.js";import"./index.esm-D0qk1tNA.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-RUlVmTdd.js";import"./tooltip-core-CtbLbaIN.js";import"./tooltip-BWSodZ_R.js";/* empty css                 */import"./overlay-anchored-De2RoJkX.js";import"./TooltipProvider-WfxxVjLz.js";import"./ReactStore-BR2X5egf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DlQXkloK.js";import"./useIsoLayoutEffect-rr3doCLQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-FSAP1RMO.js";import"./with-selector-CPAqP17f.js";import"./FloatingRootStore-CGb7ibj8.js";import"./useOpenChangeComplete-B5cZq8e9.js";import"./useAnimationFrame-cxghULwK.js";import"./useOnMount-B3EognQt.js";import"./useTimeout-CH7IJNrN.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BvptUQzi.js";import"./store-LXd43gM2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DsQJubK9.js";import"./useBaseUiId-DrPWo2yB.js";import"./safePolygon-5Q20Qu8I.js";import"./useFocus-D-Swwuxh.js";import"./usePopupHandleStore-cBpD9D2T.js";import"./FloatingPortalLite-BZfQ1D6-.js";import"./usePositioner-BcyHelQl.js";import"./DirectionContext-CLCizIR2.js";import"./as-child-button-D_TVKb1I.js";import"./overlay-events-BI-XB-08.js";/* empty css                            */import"./PopoverPopup-CIHvmfud.js";import"./useButton-DoSxRSrh.js";import"./useTriggerFocusGuards-eOf9yGEl.js";import"./useOpenInteractionType-Wzyrf-l5.js";import"./useValueChanged-BNqvqEcQ.js";import"./inertValue-DXTdNiSv.js";import"./useTriggerSwitchTransition-Digf_3Hy.js";import"./useAnchoredPopupScrollLock-MZMSEeBj.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BPjjYl5m.js";import"./PreviewCardPopup-NDNUM6fT.js";import"./use-group-length-BRN6yfH8.js";import"./circle-question-mark-hNz_asvI.js";import"./triangle-alert-D1Fx2V6v.js";import"./input-BvGT7XnT.js";import"./field-presentation-BEKcsEQf.js";/* empty css                    */import"./textarea-autosize-CjlTHBzD.js";import"./textarea-autosize-_XX-xOcC.js";import"./form-context-D6AdUX93.js";import"./button-C5PsetZu.js";import"./index-B8k91cqS.js";import"./Indicator-CdwItdhC.js";import"./Button-KD4cC_r7.js";import"./loader-circle-B1OTpYYh.js";import"./useReportStepDraft-fmEjXcZ5.js";import"./useTranslation-CICRnEQL.js";import"./x-tcju9kru.js";import"./check-DTfig5Tq.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
