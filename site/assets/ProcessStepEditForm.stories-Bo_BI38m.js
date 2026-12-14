import{i as o}from"./iframe-cUeDJAr2.js";import{H as b}from"./store-Bbk0o-dD.js";import{P as v}from"./ProcessStepEditForm-CPN-vHtY.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CFTShGO1.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C1EQn6xM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-3RbKs2wL.js";import"./createLucideIcon-DCsXxUry.js";import"./scale-D6uK9lzj.js";import"./flask-conical-Bdu18CU4.js";import"./square-pen-AKFB_sQ-.js";import"./index-BaUW4kHG.js";import"./index-UQslKhgj.js";import"./index-BG32Knqh.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CtzrnF1v.js";import"./form-provider-BkvWzN2Z.js";import"./numeric-defaults-Cin2B-GS.js";import"./form-VNa0KZ2f.js";import"./slot-Y70U-CMB.js";import"./useRender-CxL-d4V7.js";import"./useRenderElement-DNbPAAoI.js";import"./index.esm-d84DFu2m.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-C0bhoAXS.js";import"./tooltip-core-BafA2kAb.js";import"./tooltip-CUWAtxFz.js";/* empty css                 */import"./overlay-anchored-DPXtjqG5.js";import"./TooltipProvider-DtrANTTz.js";import"./ReactStore-dSll8RvR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B_gu3GQp.js";import"./useIsoLayoutEffect-9rIukrrn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_sFRVaS.js";import"./with-selector-CE_dftTa.js";import"./FloatingRootStore-CPkGuuNc.js";import"./useOpenChangeComplete-B-S_ik-r.js";import"./useAnimationFrame-D-Ebw1lw.js";import"./useOnMount-D4k0xYOx.js";import"./useTimeout-DexAlhkd.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BjoSMSyW.js";import"./store-C3GQbM0i.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B6OAFcUn.js";import"./useBaseUiId-DQRWrl4_.js";import"./safePolygon-CYnsCWJI.js";import"./useFocus-5l3zUP2a.js";import"./usePopupHandleStore-BGwXFo5L.js";import"./FloatingPortalLite-B_b8JIPy.js";import"./usePositioner-Df8_mUkM.js";import"./DirectionContext-DHzQF5c-.js";import"./as-child-button-DBIgWdsV.js";import"./overlay-events-IBEdX7F4.js";/* empty css                            */import"./PopoverPopup-Bwudxwyb.js";import"./useButton-30pBve5G.js";import"./useTriggerFocusGuards-BNcXYlnn.js";import"./useOpenInteractionType-Dul1TFiM.js";import"./useValueChanged-CH_4Av-C.js";import"./inertValue-Bx39I5HF.js";import"./useTriggerSwitchTransition-BNygYUuC.js";import"./useAnchoredPopupScrollLock-DJYLQ-cl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bc7MKHk1.js";import"./PreviewCardPopup-DcUaY3xP.js";import"./use-group-length-DSjnfHPl.js";import"./circle-question-mark-oXfD71pt.js";import"./triangle-alert-CnCbwKD4.js";import"./input-C0JPLpNe.js";import"./field-presentation-DJSiMmNN.js";/* empty css                    */import"./textarea-autosize-D9X8oWso.js";import"./textarea-autosize-D9KNDV1t.js";import"./form-context-e-rrPYy1.js";import"./button-BB7pGImu.js";import"./index-B8k91cqS.js";import"./Indicator-BbYi3nk6.js";import"./Button-Dfw5bQCY.js";import"./loader-circle-BmsJM-Vn.js";import"./useReportStepDraft-COe1sWqf.js";import"./useTranslation-CAS4HJXs.js";import"./x-gfPbdyGl.js";import"./check-Dtq8lJX4.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
