import{i as o}from"./iframe-BUjDPVnK.js";import{G as b}from"./store-CB1X3z-K.js";import{P as v}from"./ProcessStepEditForm-CxOT4861.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CewjDmkv.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-lGJssdfv.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CqDOcBEw.js";import"./createLucideIcon-rKKatfk3.js";import"./scale-D-dfJUl3.js";import"./flask-conical-CngySX-5.js";import"./square-pen-6mDmtXji.js";import"./index-UGsi3Dwv.js";import"./index-CBr4ytjA.js";import"./index-Dc6qZ_wj.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Ss_AvDOj.js";import"./form-provider-D2sENGvD.js";import"./numeric-defaults-Da8AK_45.js";import"./form-2xwIeBmq.js";import"./slot-DpkT6ifJ.js";import"./useRender-CWNTzKgy.js";import"./useRenderElement-BB_tIBlD.js";import"./index.esm-DnEBH9-s.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-C73ZR2ia.js";import"./tooltip-core-S_6WzEN_.js";import"./tooltip-B49g0CaE.js";/* empty css                 */import"./overlay-anchored-5fpInxec.js";import"./TooltipProvider-C5eAhcoS.js";import"./ReactStore-Do30a4Gy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-YkHRL53g.js";import"./useIsoLayoutEffect-DkcCDjby.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DM0QuNKW.js";import"./with-selector-Buwrg5K6.js";import"./FloatingRootStore-DZcnCl8-.js";import"./useOpenChangeComplete-D1Jtw7Xz.js";import"./useAnimationFrame-DiudNHzI.js";import"./useOnMount-BbywSjt7.js";import"./useTimeout-BKyPMRSh.js";import"./useTransitionStatus-CoTFTGoj.js";import"./store-BHFolFGe.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DRMg7m6a.js";import"./useBaseUiId-Bq6FeMr2.js";import"./safePolygon-DexWUnN8.js";import"./useFocus-DVzhC-26.js";import"./usePopupHandleStore-RfhXtxBW.js";import"./FloatingPortalLite-AxHvSPi9.js";import"./usePositioner-DlhPI6rv.js";import"./DirectionContext-D1GEGLmD.js";import"./as-child-button-B6IwVaoY.js";import"./overlay-events-DmfayLJo.js";/* empty css                            */import"./PopoverPopup-CsMHLuRh.js";import"./useButton-CR1MAiBA.js";import"./useTriggerFocusGuards-DrMWHsAs.js";import"./useOpenInteractionType-BbVGPtXk.js";import"./useValueChanged-BT8uE3ku.js";import"./inertValue-CkFsCWGA.js";import"./useTriggerSwitchTransition-dwNFpyQB.js";import"./useAnchoredPopupScrollLock-DhF7MsaU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CTbeMm_D.js";import"./PreviewCardPopup-DMotLWpq.js";import"./use-group-length-Ctzy0Vbg.js";import"./circle-question-mark-BIgE-mGB.js";import"./triangle-alert-DrN5wXn_.js";import"./input-Db7DbHS4.js";import"./field-presentation-CLY3jT1T.js";/* empty css                    */import"./textarea-autosize-DMlGDHkY.js";import"./textarea-autosize-BYZdiVOD.js";import"./form-context-BG57BcXj.js";import"./button-D4SmM3YR.js";import"./index-B8k91cqS.js";import"./Indicator-CHM6rzpa.js";import"./Button-DJewK78r.js";import"./loader-circle-C1Kr90Z2.js";import"./useReportStepDraft-C_pAK0nz.js";import"./useTranslation-Duj3daH3.js";import"./x-CzkDEWqY.js";import"./check-DjZ69D-s.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
