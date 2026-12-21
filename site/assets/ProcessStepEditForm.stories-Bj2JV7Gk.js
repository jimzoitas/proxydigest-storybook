import{i as o}from"./iframe-BmByrr4k.js";import{H as b}from"./store-BOg-XLY6.js";import{P as v}from"./ProcessStepEditForm-HrhDpYn2.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BxSEcEnN.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DEPLSWZF.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CAyaRn6A.js";import"./createLucideIcon-BQUw3Uu4.js";import"./scale-DRlpYC8D.js";import"./flask-conical-Cgw0B74B.js";import"./square-pen-gvTwQTnx.js";import"./index-BxjuC8lT.js";import"./index-DmV6dYil.js";import"./index-CwVL2OWv.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-D632a8pT.js";import"./form-provider-CyaAwE7W.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-69gLdyrA.js";import"./slot-BbxtmZtN.js";import"./useRender-C8ubuo-j.js";import"./useRenderElement-CfYZvgoT.js";import"./index.esm-ChDo_RCK.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BsUHqTdx.js";import"./tooltip-core-BWRoDxvr.js";import"./tooltip-Ds5tKIh-.js";/* empty css                 */import"./overlay-anchored-Dt2LDSIo.js";import"./TooltipProvider-C7D8AY8y.js";import"./ReactStore-_Syk8YGd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BifPFf0I.js";import"./useIsoLayoutEffect-y9zYCbI9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DNqVLOCM.js";import"./with-selector-BKTtyo5F.js";import"./FloatingRootStore-Fm0xhTKI.js";import"./useOpenChangeComplete-BcmCRlcX.js";import"./useAnimationFrame-BZ3rQzxo.js";import"./useOnMount-YcWfIKnH.js";import"./useTimeout-DQdmNlAx.js";import"./useTransitionStatus-HDGJAzXy.js";import"./store-BVPEdeLH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C9YDvKq3.js";import"./useBaseUiId-jbywS4kT.js";import"./safePolygon-DuvU5AMw.js";import"./useFocus-Doacxioh.js";import"./usePopupHandleStore-ifvmwZBK.js";import"./FloatingPortalLite-Da5_-kUs.js";import"./usePositioner-viivgkqg.js";import"./DirectionContext-D1rFwH0B.js";import"./as-child-button-Kt5kWpM6.js";import"./overlay-events-C68PBcn2.js";/* empty css                            */import"./PopoverPopup-DaFRKQlq.js";import"./useButton-DROOd3Sf.js";import"./useTriggerFocusGuards-p6wxS6iu.js";import"./useOpenInteractionType-Buxdimoz.js";import"./useValueChanged-D7Iobklf.js";import"./inertValue-DQ36W6ew.js";import"./useTriggerSwitchTransition-t4pwqFSX.js";import"./useAnchoredPopupScrollLock-ptlUjc82.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CScRHtOw.js";import"./PreviewCardPopup-i32_zeTh.js";import"./use-group-length-on68hQXC.js";import"./circle-question-mark-BnRgrzMq.js";import"./triangle-alert-8qJ7QV_K.js";import"./input-5wC_Y7zp.js";import"./field-presentation-DQT6Vwd_.js";/* empty css                    */import"./textarea-autosize-B6fDZQi6.js";import"./textarea-autosize-B2A_DPs4.js";import"./form-context-D2Mu7qHL.js";import"./button-uTJt83aR.js";import"./index-B8k91cqS.js";import"./Indicator-DJJOXQ5y.js";import"./Button-kIJ-NXAc.js";import"./loader-circle-BmXIy2Zn.js";import"./useReportStepDraft-CfjP-6tb.js";import"./useTranslation-CvrIsu5J.js";import"./x-CXTWtnTb.js";import"./check-CfdZ-wkW.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
