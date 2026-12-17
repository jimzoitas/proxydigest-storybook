import{i as o}from"./iframe-rrSocka_.js";import{H as b}from"./store-bVqdVMHv.js";import{P as v}from"./ProcessStepEditForm-CwVYkwO1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CsXokMoD.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DA7XLTRH.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Fpy9F5_g.js";import"./createLucideIcon-BRKMT2FJ.js";import"./scale-B6YS97Xe.js";import"./flask-conical-Dt-kz-RQ.js";import"./square-pen-Vec01lDz.js";import"./index-Dl612GLI.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B_zk3pll.js";import"./form-provider-h8VjocHq.js";import"./numeric-defaults-C4vUe1JI.js";import"./form-GL-USenV.js";import"./slot-CXsBT-f0.js";import"./useRender-1-w79iKS.js";import"./useRenderElement-BFObgOOW.js";import"./index.esm-BTQTBb-c.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CRVp0gBe.js";import"./tooltip-core-BFlqUMzm.js";import"./tooltip-lyCUVTxn.js";/* empty css                 */import"./overlay-anchored-Dyodlhcn.js";import"./TooltipProvider-CFi8OVn8.js";import"./ReactStore-Bh0GOZ_3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CICH0yrE.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_bCtbBT.js";import"./with-selector-gC4nVrun.js";import"./FloatingRootStore-BJuPvnf1.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./useAnimationFrame-CN0VQa6R.js";import"./useOnMount-BZTwmXZB.js";import"./useTimeout-DENFLKEO.js";import"./useTransitionStatus-DdDUYgeE.js";import"./store-BNNKjPVJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DiRETjf5.js";import"./useBaseUiId-DeD9fSln.js";import"./safePolygon-71G7SXed.js";import"./useFocus-J-86Ycvi.js";import"./usePopupHandleStore-Dt8T1uC-.js";import"./FloatingPortalLite-AbTqXInH.js";import"./usePositioner-CxiHcXbI.js";import"./DirectionContext-uCzQZ_cT.js";import"./as-child-button-uNlhXTou.js";import"./overlay-events-BHZAyOyB.js";/* empty css                            */import"./PopoverPopup-Bm_25eon.js";import"./useButton-DwAMj3wM.js";import"./useTriggerFocusGuards-CSXvLRNd.js";import"./useOpenInteractionType-Biqa_lGn.js";import"./useValueChanged-BCidX2_9.js";import"./inertValue-vsbZtLiv.js";import"./useTriggerSwitchTransition-bZpocPRi.js";import"./useAnchoredPopupScrollLock-vpyl6Xjt.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BfRJLu0u.js";import"./PreviewCardPopup-BhrPhplp.js";import"./use-group-length-B_vYspnT.js";import"./circle-question-mark-BPgaC9Rq.js";import"./triangle-alert-DMkgEoMw.js";import"./input-BJl_YqBZ.js";import"./field-presentation-BQcLaNpE.js";/* empty css                    */import"./textarea-autosize-CncJYdE3.js";import"./textarea-autosize-DF-jJMns.js";import"./form-context-DBP6LerU.js";import"./button-DW4ll7fV.js";import"./index-B8k91cqS.js";import"./Indicator-Cbv7a5zi.js";import"./Button-MT1bCCMa.js";import"./loader-circle-CfA4bhB0.js";import"./useReportStepDraft-BI49pTJ5.js";import"./useTranslation-CWsoeq8L.js";import"./x-DDKDD65S.js";import"./check-BDRvbqfI.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
