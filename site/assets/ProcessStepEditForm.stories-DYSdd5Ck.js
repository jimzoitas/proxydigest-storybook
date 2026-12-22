import{i as o}from"./iframe-BoFvwZ_z.js";import{G as b}from"./store-DYpTDjIl.js";import{P as v}from"./ProcessStepEditForm-D5AjXqaa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-czv1ikXB.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-C4bT7X19.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-bzxVHlB3.js";import"./createLucideIcon-w4K3RC7v.js";import"./scale-CmYrgcwf.js";import"./flask-conical-SRHny-1f.js";import"./square-pen-kO237akX.js";import"./index-D_uM02Q_.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DiFAy-_Y.js";import"./form-provider-BgfFgJCO.js";import"./numeric-defaults-sbxQajHi.js";import"./form-CtwjS3fL.js";import"./slot-ktVhwQPs.js";import"./useRender-DTv5buBI.js";import"./useRenderElement-BlTF8QMs.js";import"./index.esm-Be2nRGC6.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CD4I_9sm.js";import"./tooltip-core-B9IMHQX5.js";import"./tooltip-1KA7VHxS.js";/* empty css                 */import"./overlay-anchored-CuIth3TT.js";import"./TooltipProvider-27rC1S3r.js";import"./ReactStore-DKArfAZy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BrnBRUwd.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./useAnimationFrame-S666-2mt.js";import"./useOnMount-Yhc9111a.js";import"./useTimeout-CgmL7EOZ.js";import"./useTransitionStatus-p027k2SE.js";import"./store-BSZ0lvNb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CX3BV7-N.js";import"./useBaseUiId-Ban0aTrJ.js";import"./safePolygon-CGEchP5e.js";import"./useFocus-B28qOwEh.js";import"./usePopupHandleStore-DGOw_r75.js";import"./FloatingPortalLite-DyhN4Td3.js";import"./usePositioner-Cd59otKf.js";import"./DirectionContext-BF8gwR1H.js";import"./as-child-button-Cn3I3LUg.js";import"./overlay-events-C0OC9oR1.js";/* empty css                            */import"./PopoverPopup-CA2hBqFp.js";import"./useButton-BIpOFsOv.js";import"./useTriggerFocusGuards-D66S1Kb_.js";import"./useOpenInteractionType-CY0wWaJp.js";import"./useValueChanged-DA2Ri49U.js";import"./inertValue-CaaieSYX.js";import"./useTriggerSwitchTransition-Crk-514w.js";import"./useAnchoredPopupScrollLock-wLolPHmy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BLLYRHFw.js";import"./PreviewCardPopup-Bghm-2c_.js";import"./use-group-length-CQ2gO4Bk.js";import"./circle-question-mark-DGRgf8eu.js";import"./triangle-alert-5APqhFd8.js";import"./input-DSAD2-T_.js";import"./field-presentation-CCIfLfRk.js";/* empty css                    */import"./textarea-autosize-DXmk70sa.js";import"./textarea-autosize-Bkg07emQ.js";import"./form-context-BWaoUkCW.js";import"./button-C8mruwEN.js";import"./index-B8k91cqS.js";import"./Indicator-DlXZ7P6o.js";import"./Button-BLatih9R.js";import"./loader-circle-u0UeDO1d.js";import"./useReportStepDraft-CvhrIIvZ.js";import"./useTranslation-S2ARtcfK.js";import"./x-uTz959Xy.js";import"./check-Dy51aUtB.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
