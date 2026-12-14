import{i as o}from"./iframe-i6MhiFmr.js";import{H as b}from"./store-DaZrRRtq.js";import{P as v}from"./ProcessStepEditForm-DpLriixa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BJFQKC6A.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CJPRuB1_.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-tyjV7OpA.js";import"./createLucideIcon-B0jLMITO.js";import"./scale-BmkN4LYO.js";import"./flask-conical-T_P_kRbu.js";import"./square-pen-CSRO8n8f.js";import"./index-QnSjQPts.js";import"./index-BAMbBy-A.js";import"./index-C-_TaBGm.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BkwTXD_z.js";import"./form-provider-CtE226Xl.js";import"./numeric-defaults-Cin2B-GS.js";import"./form-DWicv6Sh.js";import"./slot-DrluBz35.js";import"./useRender-CryY0McL.js";import"./useRenderElement-DEUxJ01l.js";import"./index.esm-yoepYD4w.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-SGf4zV26.js";import"./tooltip-core-BnQi2lKC.js";import"./tooltip-D9tDevAd.js";/* empty css                 */import"./overlay-anchored-DMHKYXJY.js";import"./TooltipProvider-BeSksmg8.js";import"./ReactStore-n0eYyWf3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-SzwBIZPd.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BofqVeyE.js";import"./with-selector-CUMX5_9m.js";import"./FloatingRootStore-CwOAcSS5.js";import"./useOpenChangeComplete-DODbWNlg.js";import"./useAnimationFrame-BbYp5k4A.js";import"./useOnMount-B3WsoRBk.js";import"./useTimeout-COJ1QIy3.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BNVEEc9Q.js";import"./store-D7AvrXKW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BWz2dVya.js";import"./useBaseUiId-CQxdFwWv.js";import"./safePolygon-I8aT1HhO.js";import"./useFocus-C80RStvH.js";import"./usePopupHandleStore-CNF1s_tK.js";import"./FloatingPortalLite-CHGyyRED.js";import"./usePositioner-BWPf2C92.js";import"./DirectionContext-DA4HGf3-.js";import"./as-child-button-imGat_Ga.js";import"./overlay-events-D4KwljgR.js";/* empty css                            */import"./PopoverPopup-4CjT94h2.js";import"./useButton-I8cm330z.js";import"./useTriggerFocusGuards-QgB_khAp.js";import"./useOpenInteractionType-D5Ip4UbL.js";import"./useValueChanged-C9B2t9SU.js";import"./inertValue-B9C81SgQ.js";import"./useTriggerSwitchTransition-CpbNz1ZG.js";import"./useAnchoredPopupScrollLock-IQmdn-T0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Citmf9SN.js";import"./PreviewCardPopup-Dfz2Fhpo.js";import"./use-group-length-adssTbQP.js";import"./circle-question-mark-BK9QEvnF.js";import"./triangle-alert-DFbPIObC.js";import"./input-CC8dOQfF.js";import"./field-presentation-n0hIP6AC.js";/* empty css                    */import"./textarea-autosize-CQXdQ6H9.js";import"./textarea-autosize-DWp6DjnU.js";import"./form-context-Ck1zUDvJ.js";import"./button-dzeQZHm3.js";import"./index-B8k91cqS.js";import"./Indicator-Dir_0xgS.js";import"./Button-BefzQ3lt.js";import"./loader-circle-CXdxXfFv.js";import"./useReportStepDraft-BqfyG9Bb.js";import"./useTranslation-CZ6RVEXY.js";import"./x-CCNNFnel.js";import"./check-4Wya3u96.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
