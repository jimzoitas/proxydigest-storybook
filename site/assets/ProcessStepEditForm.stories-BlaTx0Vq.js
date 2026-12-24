import{i as o}from"./iframe-BMpJfKQF.js";import{G as b}from"./store-CIYxMNGP.js";import{P as v}from"./ProcessStepEditForm-DV36qsbr.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DwMAkr15.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-C1s6hYQ6.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-egd03a10.js";import"./createLucideIcon-0xnikPJF.js";import"./scale-U6WNDz_0.js";import"./flask-conical-D7YMPkT0.js";import"./square-pen-DdinshgF.js";import"./index-DhXNaJPl.js";import"./index--fd1x6oB.js";import"./index-DiMbhs-C.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CXWXPW3O.js";import"./form-provider-C3pmdCpq.js";import"./numeric-defaults-Da8AK_45.js";import"./form-Bq8MazCj.js";import"./slot-vK9GQ4dW.js";import"./useRender-CYZLe7Kp.js";import"./useRenderElement-DGLI-SKB.js";import"./index.esm-Cc8pcmd9.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CKOAdKQW.js";import"./tooltip-core-BB_PzKfo.js";import"./tooltip-BCfogdXI.js";/* empty css                 */import"./overlay-anchored-C759Ums6.js";import"./TooltipProvider-B5FcU55O.js";import"./ReactStore-1j-y28vy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dmjqc6E2.js";import"./useIsoLayoutEffect-BNeuv6u9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bc5ZP2r_.js";import"./with-selector-9emyR8m2.js";import"./FloatingRootStore-CP2Xf5YY.js";import"./useOpenChangeComplete-P2XnoD96.js";import"./useAnimationFrame-DZxbl1Fo.js";import"./useOnMount-BrM3B32C.js";import"./useTimeout-BcHCrjqM.js";import"./useTransitionStatus-BvU8I1xP.js";import"./store-BadAsIvR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C6RIse4i.js";import"./useBaseUiId-V04snBY0.js";import"./safePolygon-DzB2-bd1.js";import"./useFocus-DNg2nI3r.js";import"./usePopupHandleStore-Q5zxQ-VG.js";import"./FloatingPortalLite-DXIKcgBr.js";import"./usePositioner-KOsyxI0N.js";import"./DirectionContext-BZElKkFa.js";import"./as-child-button-DZ5ndh3n.js";import"./overlay-events-CNSrVKkP.js";/* empty css                            */import"./PopoverPopup-Cq6Sv188.js";import"./useButton-D0vJOMvc.js";import"./useTriggerFocusGuards-B7j4EMKS.js";import"./useOpenInteractionType-CG8SvQhx.js";import"./useValueChanged-CCBmQH1G.js";import"./inertValue-B0s7X851.js";import"./useTriggerSwitchTransition-C-DcrYL0.js";import"./useAnchoredPopupScrollLock-4UWTwLo0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D2ZY7Je3.js";import"./PreviewCardPopup-spQC1L9E.js";import"./use-group-length-Dbq56oa5.js";import"./circle-question-mark-CwY8b07f.js";import"./triangle-alert-DrqjbJke.js";import"./input-Z45Xr8lf.js";import"./field-presentation-BMt0UooF.js";/* empty css                    */import"./textarea-autosize-BKYAOqdV.js";import"./textarea-autosize-Ct5-iJpj.js";import"./form-context-Df_JLb8a.js";import"./button-DfzQRfyi.js";import"./index-B8k91cqS.js";import"./Indicator-CuyQU__n.js";import"./Button-DSr7hX26.js";import"./loader-circle-DEYq36nb.js";import"./useReportStepDraft-BzFpnnn3.js";import"./useTranslation-6-r6cgUW.js";import"./x-CeqtDx2n.js";import"./check-GWyjJljd.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
