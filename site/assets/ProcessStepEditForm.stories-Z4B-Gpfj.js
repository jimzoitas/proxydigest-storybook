import{i as o}from"./iframe-kaZhZ5kv.js";import{H as b}from"./store-ksl8aIou.js";import{P as v}from"./ProcessStepEditForm-DiyTbRic.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-ldxxIgpP.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DjhNK7YH.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BoRdlVKP.js";import"./createLucideIcon-DVygHP9j.js";import"./scale-CU9t8g65.js";import"./flask-conical-Cu8i8YQv.js";import"./square-pen-BlSH439a.js";import"./index-BBCLJzRg.js";import"./index-BlLHzIUY.js";import"./index-DY7IXam_.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-D_QSkQm0.js";import"./form-provider-BB28i99s.js";import"./numeric-defaults-C-yACbsU.js";import"./form-CEZeSLbw.js";import"./slot-7rVgp6SF.js";import"./useRender-B8p5yt7V.js";import"./useRenderElement-CSKvWshP.js";import"./index.esm-vr7h3oYS.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-D_bjGEpT.js";import"./tooltip-core-DRnCfFEN.js";import"./tooltip-BG03vBcB.js";/* empty css                 */import"./overlay-anchored-CTikkWYl.js";import"./TooltipProvider-BiQ3_0W0.js";import"./ReactStore-Cmes05aP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cm2WIaOq.js";import"./useIsoLayoutEffect-0aoN1t2m.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B0dbtYlY.js";import"./with-selector-DAT0GCuc.js";import"./FloatingRootStore-BeKZlcvr.js";import"./useOpenChangeComplete-CZ6CLb8K.js";import"./useAnimationFrame-DQgg7rGz.js";import"./useOnMount-D5XuR2U_.js";import"./useTimeout-B_Q0RS63.js";import"./useTransitionStatus-C45S3bye.js";import"./store-D0kUV3qM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BA5wy_DM.js";import"./useBaseUiId-DrzR6nNk.js";import"./safePolygon-Zp5Vbfbr.js";import"./useFocus-B0le0Bf-.js";import"./usePopupHandleStore-Q633bILy.js";import"./FloatingPortalLite-ofUyJKYf.js";import"./usePositioner-CSieijFO.js";import"./DirectionContext-CC6y-viV.js";import"./as-child-button-BpnISe3u.js";import"./overlay-events-uTTJX4RI.js";/* empty css                            */import"./PopoverPopup-D7XGalDH.js";import"./useButton-YAJ49N8-.js";import"./useTriggerFocusGuards-DZaJqIJV.js";import"./useOpenInteractionType-ClX69CMY.js";import"./useValueChanged-CNQ9MUsP.js";import"./inertValue-BadOCdgS.js";import"./useTriggerSwitchTransition-BcfqXweE.js";import"./useAnchoredPopupScrollLock-fLUprwce.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BT8lbxBl.js";import"./PreviewCardPopup-CnKQOM38.js";import"./use-group-length-Bm9pidVs.js";import"./circle-question-mark-DHaYrfTj.js";import"./triangle-alert-CTsKI4Rt.js";import"./input-D3v7HJZB.js";import"./field-presentation-CvWfVoi_.js";/* empty css                    */import"./textarea-autosize-DYsyJqcZ.js";import"./textarea-autosize-C16hhysQ.js";import"./form-context-dRru8tfV.js";import"./button-CXRTHBaG.js";import"./index-B8k91cqS.js";import"./Indicator-7EM43Z88.js";import"./Button-tIgOVh7Q.js";import"./loader-circle-DvzZ7tVK.js";import"./useReportStepDraft-Bu4M-Amj.js";import"./useTranslation-FfabEu5S.js";import"./x-ObXBXy1s.js";import"./check-BfLn9z0E.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
