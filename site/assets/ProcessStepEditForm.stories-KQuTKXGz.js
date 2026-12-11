import{i as o}from"./iframe-B4BdfQBA.js";import{F as b}from"./store-BCNjBhs6.js";import{P as v}from"./ProcessStepEditForm-D8UN07gk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BUPkAPg2.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CCH1aNFi.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DJ0-Ez_R.js";import"./createLucideIcon-CzMKIvx-.js";import"./scale-BSRbbMTf.js";import"./flask-conical-BGiauGy7.js";import"./square-pen-CtqggvWG.js";import"./index-Ce-MCadu.js";import"./index-BQgveM4f.js";import"./index-50NGX1u8.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-CaSS7iRZ.js";import"./form-provider-Ckff-uoD.js";import"./numeric-defaults-ob1_9KxY.js";import"./form-CeQKGWb8.js";import"./slot-C11MaB_Z.js";import"./useRender-DsPS58qr.js";import"./useRenderElement-CVxfnyqj.js";import"./index.esm-BbcQWAf5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DEm4tOMo.js";import"./tooltip-core-saMuZqP7.js";import"./tooltip-DfyoKsg4.js";/* empty css                 */import"./overlay-anchored-Da3wggcb.js";import"./TooltipProvider-D-amBeZO.js";import"./ReactStore-DptVFu7N.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B6X2HZDO.js";import"./useIsoLayoutEffect-BJpzyjzQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cbp8w16m.js";import"./with-selector-DwY8Qywx.js";import"./FloatingRootStore-D5beu6rf.js";import"./useOpenChangeComplete-CI5Ki2y6.js";import"./useAnimationFrame-B676us_p.js";import"./useOnMount-CW3Z-NzT.js";import"./useTimeout-C6gdyq4Y.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cr1CCw_v.js";import"./store-DZUCtK3p.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ClK0uMSB.js";import"./useBaseUiId-BAnFmaxP.js";import"./safePolygon-CQghGnZj.js";import"./useFocus-CeALA_ca.js";import"./usePopupHandleStore-msGkTmz3.js";import"./FloatingPortalLite-V8rLXEWN.js";import"./usePositioner-VC6oJMLL.js";import"./DirectionContext-Cse_7v6S.js";import"./as-child-button-BYmGUtW1.js";import"./overlay-events-Dnx9G4pZ.js";/* empty css                            */import"./PopoverPopup-CdoDWsKA.js";import"./useButton-ESafTFuD.js";import"./useTriggerFocusGuards-BkIyHNMB.js";import"./useOpenInteractionType-DKKuKR8H.js";import"./useValueChanged-DPB-_xZE.js";import"./inertValue-DNRjN2_8.js";import"./useTriggerSwitchTransition-CqoZ_UVF.js";import"./useAnchoredPopupScrollLock-DDQZ7-eF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BL1zyjEU.js";import"./PreviewCardPopup-DIdBDttR.js";import"./use-group-length-qO0rJQK_.js";import"./circle-question-mark-4h3e2mV3.js";import"./triangle-alert-17u9Sl7D.js";import"./input-evdN_L1-.js";import"./field-presentation-DKSJ0htR.js";/* empty css                    */import"./textarea-autosize-BgVTqHt3.js";import"./textarea-autosize-CV5dFjzG.js";import"./form-context-C99K0d7U.js";import"./button-BVCrQMNx.js";import"./index-B8k91cqS.js";import"./Indicator-BanDuxWY.js";import"./Button-DQvJx8No.js";import"./loader-circle-C1yNqlV4.js";import"./useReportStepDraft-BsOAvGGk.js";import"./useTranslation-CmnMyrv7.js";import"./x-DMb8dTV9.js";import"./check-CLOgDAO5.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
