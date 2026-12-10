import{i as o}from"./iframe-CdpVN9wH.js";import{F as b}from"./store-BSVVk0To.js";import{P as v}from"./ProcessStepEditForm-C9ZE-O9f.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CloFrfS9.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BQ08AgsI.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DTQnkvmb.js";import"./createLucideIcon-Bx4kiNr9.js";import"./scale-CYn5p6A0.js";import"./flask-conical-D2KYe76s.js";import"./square-pen-BBYwtz0H.js";import"./index-DnpDdL7T.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-C0MmB9as.js";import"./form-provider-1t7kt6uR.js";import"./numeric-defaults-CEb0hA8-.js";import"./form-Bp_6aX40.js";import"./slot-BR2Y4127.js";import"./useRender-D9vzExTY.js";import"./useRenderElement-DBh3SJYf.js";import"./index.esm-BXDE2heN.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DFOtNPEY.js";import"./tooltip-core-DIMrIYID.js";import"./tooltip-DfIGnCyU.js";/* empty css                 */import"./overlay-anchored-rfsaiIe4.js";import"./TooltipProvider-CPnZ5CCh.js";import"./ReactStore-CQ2Sutuq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DttQ9hEZ.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-uOuTYgPb.js";import"./with-selector-pwXqxR0h.js";import"./FloatingRootStore-Bu9MN2yG.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./useAnimationFrame-B1dn9ajy.js";import"./useOnMount-wFzcsaiJ.js";import"./useTimeout-C1EDdKq2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DHSE8NxT.js";import"./store-Cr95grbr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSIW5xxb.js";import"./useBaseUiId-C5fFcxg3.js";import"./safePolygon-DWwbCXne.js";import"./useFocus-NaxlxxIK.js";import"./usePopupHandleStore-DYxiH2o4.js";import"./FloatingPortalLite-LNUAdHXG.js";import"./usePositioner-w21v98PR.js";import"./DirectionContext-HpO7snNv.js";import"./as-child-button-wm3voJ7D.js";import"./overlay-events-Ku8BozZk.js";/* empty css                            */import"./PopoverPopup-CgrF81to.js";import"./useButton-Z0J-omoZ.js";import"./useTriggerFocusGuards-BNuFX2M0.js";import"./useOpenInteractionType-DUm0Ygqz.js";import"./useValueChanged-Cz6Ylfos.js";import"./inertValue-DnvTc3gj.js";import"./useTriggerSwitchTransition-D_ljWNSg.js";import"./useAnchoredPopupScrollLock-OzKVSOcJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-kEBoZwxY.js";import"./PreviewCardPopup-Drj3UAmw.js";import"./use-group-length-RyObVpr4.js";import"./circle-question-mark-Dm7I-7TI.js";import"./triangle-alert-BjU9o7wm.js";import"./input-BPc5-rZ4.js";import"./field-presentation-Bm2kWgyi.js";/* empty css                    */import"./textarea-autosize-aqQ-LO5g.js";import"./textarea-autosize-sLXRt1mT.js";import"./form-context-u2VePGvq.js";import"./button-DOB2hlTW.js";import"./index-B8k91cqS.js";import"./Indicator-CpHSJyVh.js";import"./Button-BQz2HcXR.js";import"./loader-circle-CDW2E3ma.js";import"./useReportStepDraft-BySvyxxs.js";import"./useTranslation-DcHzkT0v.js";import"./x-BhcWQb1K.js";import"./check-Dy5TuOf6.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
