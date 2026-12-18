import{i as o}from"./iframe-CiOPTJ9N.js";import{H as b}from"./store-CzL58XMR.js";import{P as v}from"./ProcessStepEditForm-Blxnn-ts.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-AIfT4cwZ.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DmVHy8cY.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bq-q8lBv.js";import"./createLucideIcon-ojCb-Uvu.js";import"./scale-TIBd3nic.js";import"./flask-conical-DibF5GXb.js";import"./square-pen-DAYAhIo8.js";import"./index-DO_zTy89.js";import"./index-B6PlyuTu.js";import"./index-C_lpPNCz.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CMWoZSPo.js";import"./form-provider-Bswp76hJ.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-CoYEmSXq.js";import"./slot-CyqcBu2M.js";import"./useRender-Dakidp3i.js";import"./useRenderElement-4ppdMBZS.js";import"./index.esm-Dci1riNA.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Dbe3l3kk.js";import"./tooltip-core-B7gW5khW.js";import"./tooltip-B3xSk_8N.js";/* empty css                 */import"./overlay-anchored-Dm_n13Un.js";import"./TooltipProvider-5efiVTpq.js";import"./ReactStore-OqrsHnO9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-OgvL0qy-.js";import"./useIsoLayoutEffect-CI2ppurR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-QmTP_9Kj.js";import"./with-selector-Byv5YUP5.js";import"./FloatingRootStore-YRIqWl-c.js";import"./useOpenChangeComplete-m3Xc4xOa.js";import"./useAnimationFrame-D7SiRsDd.js";import"./useOnMount-Bb0TY2a1.js";import"./useTimeout-mjuLVLGk.js";import"./useTransitionStatus-i8vROly5.js";import"./store-BjRqyxrY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BALTNBwG.js";import"./useBaseUiId-DdAjsaWa.js";import"./safePolygon-5cTcYmxi.js";import"./useFocus-kzquajmM.js";import"./usePopupHandleStore-DDA5toM2.js";import"./FloatingPortalLite-Dr3VmTUE.js";import"./usePositioner-DpMNeaQg.js";import"./DirectionContext-36r8GnfH.js";import"./as-child-button-Zsw7e5T_.js";import"./overlay-events-Dmzg8Sx9.js";/* empty css                            */import"./PopoverPopup-CEQrhD7_.js";import"./useButton-xb0H-oM_.js";import"./useTriggerFocusGuards-DaR1805Q.js";import"./useOpenInteractionType-DDXmBm1g.js";import"./useValueChanged-C09HQ9i2.js";import"./inertValue-D7-TYIoG.js";import"./useTriggerSwitchTransition-CfWzC023.js";import"./useAnchoredPopupScrollLock-ZqiGP_I1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C_vbjM9m.js";import"./PreviewCardPopup-CBQqytEx.js";import"./use-group-length-Dke8F9uH.js";import"./circle-question-mark-D5-hxYa8.js";import"./triangle-alert-54GmgxaK.js";import"./input-DTbOv3N5.js";import"./field-presentation-DepAO42z.js";/* empty css                    */import"./textarea-autosize-BCLXvu8a.js";import"./textarea-autosize-YP6rVsPS.js";import"./form-context-BIBDuy_C.js";import"./button-BEm782WU.js";import"./index-B8k91cqS.js";import"./Indicator-Ds3qcMQY.js";import"./Button-BAESSxxJ.js";import"./loader-circle-CrL7M-s4.js";import"./useReportStepDraft-DAVTlGzv.js";import"./useTranslation-LymzK3oI.js";import"./x-BANXbbhS.js";import"./check-BkgrxgKh.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
