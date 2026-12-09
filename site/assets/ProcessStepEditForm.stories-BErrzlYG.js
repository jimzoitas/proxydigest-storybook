import{i as o}from"./iframe-D4jK_Ide.js";import{F as b}from"./store-C92K1ijJ.js";import{P as v}from"./ProcessStepEditForm-DxvVJVcp.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-igoaeRIa.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-muCNei7r.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BqepOO6y.js";import"./createLucideIcon-CmcOSHWI.js";import"./scale-DQTJf5vV.js";import"./flask-conical-vrPnCjGg.js";import"./square-pen-BEECYuLx.js";import"./index-B97t1d2R.js";import"./index-7RPOHy_v.js";import"./index-63yOePes.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-GEnjbIi0.js";import"./form-provider-LaPFKgX0.js";import"./numeric-defaults-CmUSL4q5.js";import"./form-ChDv0TRl.js";import"./slot-BHwuTsj_.js";import"./useRender-DNGnlcYD.js";import"./useRenderElement-CPECTe_W.js";import"./index.esm-BdEPbym3.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DdIiTg-w.js";import"./tooltip-core-Bw9WOLIK.js";import"./tooltip-CsVd4cqs.js";/* empty css                 */import"./overlay-anchored-C45GbKdK.js";import"./TooltipProvider-D8K78gWv.js";import"./ReactStore-DB_prrFS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-rOH9-Obl.js";import"./useIsoLayoutEffect-B8L085V6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_Uk1iwP.js";import"./with-selector-Cung-fQC.js";import"./FloatingRootStore-CMu_zZnP.js";import"./useOpenChangeComplete-2j9f9kq9.js";import"./useAnimationFrame-Cp4fywOS.js";import"./useOnMount-PmVZDST3.js";import"./useTimeout-BeJPMpCg.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BCuDk_Hk.js";import"./store-CwGdtLsl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Ahi_GGg2.js";import"./useBaseUiId-BTTUuaf-.js";import"./safePolygon-CEvCbsPG.js";import"./useFocus-BB4W12Wn.js";import"./usePopupHandleStore-enscazjF.js";import"./FloatingPortalLite-CjWN2fNV.js";import"./usePositioner-BL659ZPn.js";import"./DirectionContext-BiNc5iFf.js";import"./as-child-button-C6SsbCKM.js";import"./overlay-events-DZJLGts_.js";/* empty css                            */import"./PopoverPopup-piapUX-Y.js";import"./useButton-DDev0ud-.js";import"./useTriggerFocusGuards-GHibZetv.js";import"./useOpenInteractionType-CbqgLbiZ.js";import"./useValueChanged-B9aXT9YU.js";import"./inertValue-CHEhegMf.js";import"./useTriggerSwitchTransition-QhL6iKwI.js";import"./useAnchoredPopupScrollLock-FJf8dpzW.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D1XzV9c5.js";import"./PreviewCardPopup-wBcP5bQB.js";import"./use-group-length-DHckWCj0.js";import"./circle-question-mark-8uROLLYL.js";import"./triangle-alert-D_Z2y-Pa.js";import"./input-BT9NAn57.js";import"./field-presentation-88_Lj6Vy.js";/* empty css                    */import"./textarea-autosize-Ctgaiagw.js";import"./textarea-autosize-2TxMh-vF.js";import"./form-context-DMl1l0yU.js";import"./button-DNathEHE.js";import"./index-B8k91cqS.js";import"./Indicator-CW99_MN5.js";import"./Button-BcWnYPfW.js";import"./loader-circle-Dl21thAE.js";import"./useReportStepDraft-BA2fgZhk.js";import"./useTranslation-C9z_kKRN.js";import"./x-efTEeDUL.js";import"./check-K-LOPUSG.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
