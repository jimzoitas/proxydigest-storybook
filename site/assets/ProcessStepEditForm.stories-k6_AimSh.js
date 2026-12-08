import{i as o}from"./iframe-BWEHvRMn.js";import{F as b}from"./store-DBKNKT-P.js";import{P as v}from"./ProcessStepEditForm-CC7CD0bd.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DFDtRbRf.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-B7GzjxT9.js";import"./schemas-C5jySIcZ.js";import"./scale-DSEx7fa2.js";import"./createLucideIcon-CsZ8LYFG.js";import"./flask-conical-DSHlsedm.js";import"./square-pen-BHjinUdv.js";import"./index-pzXX4W9g.js";import"./index-K6pownrw.js";import"./index-CGv1dWdK.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-BYBDqyvo.js";import"./form-provider-CktgsLPX.js";import"./numeric-defaults-BpAJhb5R.js";import"./form-C0QtDhWL.js";import"./slot-Cwwm5NYS.js";import"./useRender-DNg5l4o5.js";import"./useRenderElement-CH1figYU.js";import"./index.esm-N0zkxefN.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-C1a5Kxjz.js";import"./tooltip-core-Bavu-MV2.js";import"./tooltip-DrVke-RP.js";/* empty css                 */import"./overlay-anchored-CDl-VXMG.js";import"./TooltipProvider-TlgEAYWq.js";import"./ReactStore-jukd4yAi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bq4WW8h3.js";import"./useIsoLayoutEffect-CJ396Y24.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CeUJD32A.js";import"./with-selector-BYls5AuS.js";import"./FloatingRootStore-hHzgE4dP.js";import"./useOpenChangeComplete-uiw7drtD.js";import"./useAnimationFrame-D5Dy8Bfw.js";import"./useOnMount-BlNlAGPn.js";import"./useTimeout-BV-kTsk2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Bo4Ut-04.js";import"./store-yj3R2quq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D9QNQooP.js";import"./useBaseUiId-Bqnpak8l.js";import"./safePolygon-D7suSNws.js";import"./useFocus-cbfmnEbj.js";import"./usePopupHandleStore-CkAmfrP8.js";import"./FloatingPortalLite-C6UXPA20.js";import"./usePositioner-agdiNotM.js";import"./DirectionContext-DK6DKkOq.js";import"./as-child-button-DbJtFmfL.js";import"./overlay-events-BXVHk2XF.js";/* empty css                            */import"./PopoverPopup-uqY0P6c_.js";import"./useButton-CvQJ3rst.js";import"./useTriggerFocusGuards-B4jbzdEd.js";import"./useOpenInteractionType-CFn0DzvD.js";import"./useValueChanged-BOsXsbUw.js";import"./inertValue-he1UHufa.js";import"./useTriggerSwitchTransition-D77eYa0l.js";import"./useAnchoredPopupScrollLock-bqPp27cn.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-n1bpeDO-.js";import"./PreviewCardPopup-Bo1bdijK.js";import"./use-group-length-VP1kHl5j.js";import"./circle-question-mark-C99n3CAX.js";import"./triangle-alert-CYRGdO_f.js";import"./input-C7AYb_KF.js";import"./field-presentation-ChQzO44a.js";/* empty css                    */import"./textarea-autosize-DDexWYXP.js";import"./textarea-autosize-ClcA27G8.js";import"./form-context-fR92OnB3.js";import"./button-bBLqCpbq.js";import"./index-B8k91cqS.js";import"./Indicator-YGKnwXpk.js";import"./Button-DaaguxkE.js";import"./loader-circle-CdIJvhjd.js";import"./useReportStepDraft-gyTIVqJ7.js";import"./useTranslation-DgcFxiwA.js";import"./x-DDbKbVYC.js";import"./check-CFX2Idiv.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const ie=["Editable","Saving"];export{r as Editable,i as Saving,ie as __namedExportsOrder,re as default};
