import{i as o}from"./iframe-Cp_sHRq3.js";import{H as b}from"./store-DM9n8yme.js";import{P as v}from"./ProcessStepEditForm-CSVA-SNE.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CAq86rWQ.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Cpj6pyaa.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DN_kxXQm.js";import"./createLucideIcon-DLHfsfLR.js";import"./scale-_k9kJnPM.js";import"./flask-conical-C5d5mlV5.js";import"./square-pen-DQ07G-2F.js";import"./index-wo0HBtiK.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-8KoAWhTQ.js";import"./form-provider-oOcQYwpM.js";import"./numeric-defaults-Cin2B-GS.js";import"./form-CJ59Utah.js";import"./slot-BFyHU8sF.js";import"./useRender-DTSzhKjJ.js";import"./useRenderElement-BLf1H7vI.js";import"./index.esm-BCKKNiPq.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-gzJlk2RD.js";import"./tooltip-core-Ci2FKQLY.js";import"./tooltip-CY5ujJso.js";/* empty css                 */import"./overlay-anchored-D7oeUJrp.js";import"./TooltipProvider-DvSNB9kd.js";import"./ReactStore-ppjwMVST.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-OyOrnHTE.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbN2exqg.js";import"./with-selector-CTJvd00K.js";import"./FloatingRootStore-C5AEVfDp.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./useOnMount-Co2MH6RN.js";import"./useTimeout-CDglJLiK.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CwLH58ti.js";import"./store-DV-dZYOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BI9jorix.js";import"./useBaseUiId-I7iAphPN.js";import"./safePolygon-BJNTA7eB.js";import"./useFocus-CxGRqt1L.js";import"./usePopupHandleStore-JlAm-gD5.js";import"./FloatingPortalLite-BVdTHKrU.js";import"./usePositioner-BtZo0w7u.js";import"./DirectionContext-BVLYhRB5.js";import"./as-child-button-BEl8YwZX.js";import"./overlay-events-VGQeK2Be.js";/* empty css                            */import"./PopoverPopup-D_RyxegR.js";import"./useButton-BJyDTRDn.js";import"./useTriggerFocusGuards-BoflbTy-.js";import"./useOpenInteractionType-DINnVki6.js";import"./useValueChanged-c_6qHEap.js";import"./inertValue-fJAo3mFH.js";import"./useTriggerSwitchTransition-BP7jll65.js";import"./useAnchoredPopupScrollLock-0MrDCFrk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CNb_3ac-.js";import"./PreviewCardPopup-B2J-nJ4R.js";import"./use-group-length-Dj36liTo.js";import"./circle-question-mark-BWQ7Dzia.js";import"./triangle-alert-CQFceczO.js";import"./input-CA-Xadvi.js";import"./field-presentation-PHIbecxR.js";/* empty css                    */import"./textarea-autosize-9NL6yVam.js";import"./textarea-autosize-B4FezbaD.js";import"./form-context-BkttzkLe.js";import"./button-B-HdopbU.js";import"./index-B8k91cqS.js";import"./Indicator-DZmk1Qhn.js";import"./Button-ByVFBI5d.js";import"./loader-circle-CWXd41I_.js";import"./useReportStepDraft-C1Pnd-l4.js";import"./useTranslation-bJ8zCvy9.js";import"./x-7opR1ftB.js";import"./check-BWd6wJCs.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
