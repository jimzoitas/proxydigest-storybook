import{i as o}from"./iframe-eRYvOw86.js";import{G as b}from"./store-EBPCnWGc.js";import{P as v}from"./ProcessStepEditForm-BifDbfvF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-AF-iMVaz.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CwRQ8mpk.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DQuqxHL9.js";import"./createLucideIcon-Bs1u60wE.js";import"./scale-CHQwwXIl.js";import"./flask-conical-hV0Lyaj9.js";import"./square-pen-DVCVwl8i.js";import"./index-D71O-d_G.js";import"./index-pX3PtzFR.js";import"./index-Cut7TVVc.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-OaRmxBwf.js";import"./form-provider-BWWrXKZ0.js";import"./numeric-defaults-Da8AK_45.js";import"./form-Qj9fIh3B.js";import"./slot-C7wnkz7d.js";import"./useRender-CsxgYUPR.js";import"./useRenderElement-vnBGb2Z-.js";import"./index.esm-Cpmqdmew.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CpMd5In4.js";import"./tooltip-core-BKuw1Dnp.js";import"./tooltip-Be_QgU_P.js";/* empty css                 */import"./overlay-anchored-TaYj5xPM.js";import"./TooltipProvider-FewZ-dIl.js";import"./ReactStore-B28Qn3cC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BVRH_-Gm.js";import"./useIsoLayoutEffect-BQZ1XA5L.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgTEqoyK.js";import"./with-selector-BQugqNFU.js";import"./FloatingRootStore-B-zDFNG9.js";import"./useOpenChangeComplete-CuCfZQ_w.js";import"./useAnimationFrame-HZjBZgyl.js";import"./useOnMount-ZHsuRraI.js";import"./useTimeout-DsJP0p7K.js";import"./useTransitionStatus-R4AAsuWI.js";import"./store-DPNfrg8V.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-LVfBWa3I.js";import"./useBaseUiId-BjyiwiDb.js";import"./safePolygon-DhmV_mLk.js";import"./useFocus-d4S-Bua9.js";import"./usePopupHandleStore-CTial31r.js";import"./FloatingPortalLite-VD2AYGWU.js";import"./usePositioner-B7_Ax7nQ.js";import"./DirectionContext-nbmJR6IC.js";import"./as-child-button-D28jqS93.js";import"./overlay-events-Jqxd6fdY.js";/* empty css                            */import"./PopoverPopup-BC8_NNVX.js";import"./useButton-CamXUw3F.js";import"./useTriggerFocusGuards-BMFwRuDj.js";import"./useOpenInteractionType-eligYheW.js";import"./useValueChanged-DX_JfOQS.js";import"./inertValue-gkMjGiqx.js";import"./useTriggerSwitchTransition-BUjXAMQy.js";import"./useAnchoredPopupScrollLock-BKQLPNbk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D2Hf5Kdy.js";import"./PreviewCardPopup-D_YX-oe9.js";import"./use-group-length-DZIqjTFc.js";import"./circle-question-mark-BCJp3W_w.js";import"./triangle-alert-Dh0vcOiw.js";import"./input-DGfWKhSh.js";import"./field-presentation-T_VlYWmD.js";/* empty css                    */import"./textarea-autosize-C4yhtHq_.js";import"./textarea-autosize-C3N9kbge.js";import"./form-context-BEEqugKI.js";import"./button-Cwz7mPT0.js";import"./index-B8k91cqS.js";import"./Indicator-D2ACu0Ah.js";import"./Button-CmmZCCVx.js";import"./loader-circle-DUK9XLgS.js";import"./useReportStepDraft-D6bztk5b.js";import"./useTranslation-DhxWwZQn.js";import"./x-xHHy__qQ.js";import"./check-DA-jlwii.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
