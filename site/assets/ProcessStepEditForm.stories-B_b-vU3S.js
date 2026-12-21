import{i as o}from"./iframe-AF4kJqu_.js";import{H as b}from"./store-Bp5DlJxv.js";import{P as v}from"./ProcessStepEditForm-CB4fJp5X.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-C9vkiX4k.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-ImzF5nCO.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CheTxkCo.js";import"./createLucideIcon-7ofEo0Wx.js";import"./scale-DLXRCLiJ.js";import"./flask-conical-CgcBKb0D.js";import"./square-pen-D8DYPuoX.js";import"./index-CYX22cGl.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DfbuGGNm.js";import"./form-provider-aQfvOxEQ.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-BVG5ahJo.js";import"./slot-BuyekP_G.js";import"./useRender-tzuM8g60.js";import"./useRenderElement-CePFMshw.js";import"./index.esm-C9dRP3uX.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Bre6ShPF.js";import"./tooltip-core-5vXv5I1D.js";import"./tooltip-Ckm4XLdF.js";/* empty css                 */import"./overlay-anchored-D1EpDjHc.js";import"./TooltipProvider-DMXQbBZk.js";import"./ReactStore-DTJ276Gr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DrmVkHel.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CuqZce6E.js";import"./with-selector-CliHaLhg.js";import"./FloatingRootStore-D4bN_sdW.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./useAnimationFrame-Dok3afgw.js";import"./useOnMount-BozFzCOn.js";import"./useTimeout-cIPUXDOr.js";import"./useTransitionStatus-B3tct9_w.js";import"./store-H3Yt2u8L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BmRHuvwe.js";import"./useBaseUiId-D0trDaS2.js";import"./safePolygon-BRgwKIJq.js";import"./useFocus-CCdP0r9U.js";import"./usePopupHandleStore-DFbUcDRj.js";import"./FloatingPortalLite-DckKG-34.js";import"./usePositioner-BRadm5rf.js";import"./DirectionContext-BZ2gYeFV.js";import"./as-child-button-BApS6lXV.js";import"./overlay-events-BCXdlWe2.js";/* empty css                            */import"./PopoverPopup-DGuGdaU8.js";import"./useButton-CdyLbwzB.js";import"./useTriggerFocusGuards-Caac9dkf.js";import"./useOpenInteractionType-Ck5cYTnX.js";import"./useValueChanged-D2tqD1QZ.js";import"./inertValue-DzAA6vhM.js";import"./useTriggerSwitchTransition-8c2Rt1ji.js";import"./useAnchoredPopupScrollLock-D7QI2a96.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-2V4acI_s.js";import"./PreviewCardPopup-D6qfvEpX.js";import"./use-group-length-BqiPHGJD.js";import"./circle-question-mark-B_Toswfc.js";import"./triangle-alert-iT5IntMu.js";import"./input-BHejeGxk.js";import"./field-presentation-D2a_Sg-K.js";/* empty css                    */import"./textarea-autosize-gedqKOWC.js";import"./textarea-autosize-Bt0EX--v.js";import"./form-context-C5J_RKQ1.js";import"./button-DcyjcVEF.js";import"./index-B8k91cqS.js";import"./Indicator-CDDTd32S.js";import"./Button-C5SGN91Z.js";import"./loader-circle-JQaY29g6.js";import"./useReportStepDraft-loTLq6PC.js";import"./useTranslation-CJ192kx3.js";import"./x-DcNM-84_.js";import"./check-tb1J-awb.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
