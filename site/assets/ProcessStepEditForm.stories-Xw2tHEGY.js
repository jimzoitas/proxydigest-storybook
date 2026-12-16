import{i as o}from"./iframe-CBFBASTT.js";import{H as b}from"./store-6PFwkFgA.js";import{P as v}from"./ProcessStepEditForm-DHppwWXN.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-QKLiKBCp.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DIGTzLtK.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-D0pRTjeW.js";import"./createLucideIcon-CLSovulM.js";import"./scale-B4dhYrOH.js";import"./flask-conical-El6yj45G.js";import"./square-pen-LRriE--Y.js";import"./index-Ypymnj9V.js";import"./index-DkjV9x0V.js";import"./index-C0LP1Lar.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BryaIOWa.js";import"./form-provider-aXKF1SNY.js";import"./numeric-defaults-Vreoz46H.js";import"./form-CYAvLQpw.js";import"./slot-CpcNcIR8.js";import"./useRender-Dl2fNLBo.js";import"./useRenderElement-D0RNHffh.js";import"./index.esm-DaTA7Qkt.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BuPB-RZv.js";import"./tooltip-core-Dc2ONQHe.js";import"./tooltip-BHcDuFHo.js";/* empty css                 */import"./overlay-anchored-B1IehC2u.js";import"./TooltipProvider-CcigYuOh.js";import"./ReactStore-ByXrNI9n.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Db9EcnzK.js";import"./useIsoLayoutEffect-Coo2ZGp-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DX_AmNoy.js";import"./with-selector-DRq93-o4.js";import"./FloatingRootStore-B_lrpcYk.js";import"./useOpenChangeComplete-D7HkGxRA.js";import"./useAnimationFrame-CI5C8O8l.js";import"./useOnMount-sxZUuf2z.js";import"./useTimeout-7RhhU_wR.js";import"./useTransitionStatus-BlrcH0f8.js";import"./store-eSj2gryD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-O51JXI4l.js";import"./useBaseUiId-WLWqp5mb.js";import"./safePolygon-jC_8czbS.js";import"./useFocus-egyOfxpG.js";import"./usePopupHandleStore-DZSTibqD.js";import"./FloatingPortalLite-cQ3o8bat.js";import"./usePositioner-DS4RpLp3.js";import"./DirectionContext-GW0Lu9Zd.js";import"./as-child-button-DEnazYjz.js";import"./overlay-events-BdxYU0Rt.js";/* empty css                            */import"./PopoverPopup-B2CX1NIa.js";import"./useButton-C7LhZ1wn.js";import"./useTriggerFocusGuards-OA6r1LJc.js";import"./useOpenInteractionType-CAj_N_Zk.js";import"./useValueChanged-BLDkH38B.js";import"./inertValue-DYqCGM5y.js";import"./useTriggerSwitchTransition-CncJfZgm.js";import"./useAnchoredPopupScrollLock-ZkkGPjVM.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B8ycHO8G.js";import"./PreviewCardPopup-LW2l0G0C.js";import"./use-group-length-CmefRxpw.js";import"./circle-question-mark-BJUpHyVt.js";import"./triangle-alert-DXum-2R8.js";import"./input-B5f9oxuK.js";import"./field-presentation-D4V_DdlC.js";/* empty css                    */import"./textarea-autosize-CARaXEQr.js";import"./textarea-autosize-BPSg3VYv.js";import"./form-context-u-V0jBpF.js";import"./button-CGZBP7Ks.js";import"./index-B8k91cqS.js";import"./Indicator-BShSLZyX.js";import"./Button-7ZP8TOii.js";import"./loader-circle-DaAvVsAs.js";import"./useReportStepDraft-Cy5GyXpL.js";import"./useTranslation-Bfb2UJ9U.js";import"./x-ClNCIP4W.js";import"./check-4P9KRppw.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
