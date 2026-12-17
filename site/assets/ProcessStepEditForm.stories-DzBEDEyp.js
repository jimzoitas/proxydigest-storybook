import{i as o}from"./iframe-tkSE8R2S.js";import{H as b}from"./store-CiMDwnY1.js";import{P as v}from"./ProcessStepEditForm-DJ0DlPoU.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-9n1qiuPs.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BYPXasv7.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-D2kC5JIm.js";import"./createLucideIcon-CQ4B5uoQ.js";import"./scale-DzXdxqN4.js";import"./flask-conical-CONaAtcf.js";import"./square-pen-BCCJLt1h.js";import"./index-DLivtUze.js";import"./index-J3pbaz_4.js";import"./index-Bi3LR-Xh.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-PH3w8hm7.js";import"./form-provider-DF2BAJ5f.js";import"./numeric-defaults-C4vUe1JI.js";import"./form-CoKYZV8W.js";import"./slot-fVwPqY38.js";import"./useRender-CxPiDVZx.js";import"./useRenderElement-BmzAvjTt.js";import"./index.esm-CAUI-4Z1.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Dgn-D_Vh.js";import"./tooltip-core-DKFQpX5H.js";import"./tooltip-BUuEQqne.js";/* empty css                 */import"./overlay-anchored-DlnT7-hf.js";import"./TooltipProvider-ARYLNEwS.js";import"./ReactStore-5DUlWmgW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CDEVYBDw.js";import"./useIsoLayoutEffect-2lx47PWU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-iTkmfoEE.js";import"./with-selector-BWy4DM2b.js";import"./FloatingRootStore-Cf9vtH4k.js";import"./useOpenChangeComplete-BKqPLO7I.js";import"./useAnimationFrame-lWsQjhJJ.js";import"./useOnMount-aVdxNjhU.js";import"./useTimeout-ClEssGrW.js";import"./useTransitionStatus-DqNNCkYo.js";import"./store-C3pMpe-n.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BWTBGuur.js";import"./useBaseUiId-B1vqLJrY.js";import"./safePolygon-CC8xAT_0.js";import"./useFocus-Du_ZjF7u.js";import"./usePopupHandleStore-BwG6kJlt.js";import"./FloatingPortalLite-BgnvlD7g.js";import"./usePositioner-6G-dieY4.js";import"./DirectionContext-DXRsYGcm.js";import"./as-child-button-B62RQuji.js";import"./overlay-events-Bwpt18Vd.js";/* empty css                            */import"./PopoverPopup-B6xJp2D9.js";import"./useButton-Co16DyAs.js";import"./useTriggerFocusGuards-WoOQZckD.js";import"./useOpenInteractionType-TWdx80wI.js";import"./useValueChanged-DlU8on5t.js";import"./inertValue-P89GhFlI.js";import"./useTriggerSwitchTransition-DoF9q_ee.js";import"./useAnchoredPopupScrollLock-BHUrhFdD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BLUO_OQW.js";import"./PreviewCardPopup-CxPaODGs.js";import"./use-group-length-GN6870Fp.js";import"./circle-question-mark-DJu9BT6A.js";import"./triangle-alert-pIiMClw8.js";import"./input-DO0SmS3E.js";import"./field-presentation-DySN5JoO.js";/* empty css                    */import"./textarea-autosize-fgX_ulXb.js";import"./textarea-autosize-BcLhL_sb.js";import"./form-context-5ba784xY.js";import"./button-b82124hy.js";import"./index-B8k91cqS.js";import"./Indicator-CaQgM_D3.js";import"./Button-BNZ5ugdf.js";import"./loader-circle-xu53VoxH.js";import"./useReportStepDraft-BCKZoHjB.js";import"./useTranslation-ia2Yn8n1.js";import"./x-3ak13Jp0.js";import"./check-BXeNfEiO.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
