import{i as o}from"./iframe-CUHLA5n3.js";import{H as b}from"./store-nuNZW-Ae.js";import{P as v}from"./ProcessStepEditForm-DpPWA8NW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CQri1cZS.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-zT075i-S.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DNeNRKv_.js";import"./createLucideIcon-DR1t2LB9.js";import"./scale-DyFpA6Qk.js";import"./flask-conical-C_sbL09m.js";import"./square-pen-DbZdDsh9.js";import"./index-DWDPBd5W.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DSDBFJwv.js";import"./form-provider-ZBfVSq43.js";import"./numeric-defaults-BaDIK_fA.js";import"./form-CMh55sd5.js";import"./slot-CCyN7NjP.js";import"./useRender-BqRDaO4H.js";import"./useRenderElement-BE7jofem.js";import"./index.esm-BZBPwkho.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DyAJ-m3U.js";import"./tooltip-core-C_1bISzu.js";import"./tooltip-WBLwBBF5.js";/* empty css                 */import"./overlay-anchored-CpJNjD6L.js";import"./TooltipProvider-DKVYU3eR.js";import"./ReactStore-C-0XVJ5A.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CJH9feQU.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-4VCqnoc_.js";import"./with-selector-CDjEsok9.js";import"./FloatingRootStore-CCYtIsYD.js";import"./useOpenChangeComplete-N5270bBx.js";import"./useAnimationFrame-BLcQDv82.js";import"./useOnMount-CY5FIaQ3.js";import"./useTimeout-DhqKD_6C.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./store-BeiOrnmn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BsIQv08l.js";import"./useBaseUiId-D5Z4rB7B.js";import"./safePolygon-8k7EsOXa.js";import"./useFocus-DPIb_trR.js";import"./usePopupHandleStore-B2ZbqY8z.js";import"./FloatingPortalLite-ug-csIqe.js";import"./usePositioner-B03p3FUt.js";import"./DirectionContext-CVS1QAYF.js";import"./as-child-button-Bor7Hx28.js";import"./overlay-events-CtzghA8O.js";/* empty css                            */import"./PopoverPopup-DOAPjQd4.js";import"./useButton-DXYqfqRo.js";import"./useTriggerFocusGuards-Dk1Geq9E.js";import"./useOpenInteractionType-CESq9FT8.js";import"./useValueChanged-qc7OSVBb.js";import"./inertValue-Capxxs-P.js";import"./useTriggerSwitchTransition-B5d-8pz5.js";import"./useAnchoredPopupScrollLock-UZ2OBV_7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-F_2dbiZ6.js";import"./PreviewCardPopup-DQz3VBPA.js";import"./use-group-length-BTTaWZdx.js";import"./circle-question-mark-Bedtdycr.js";import"./triangle-alert-Bb6ClcDe.js";import"./input-D05x8LJt.js";import"./field-presentation-Cix0AL0S.js";/* empty css                    */import"./textarea-autosize-Cooaz9v2.js";import"./textarea-autosize-BM9_WdQc.js";import"./form-context-DXGzN9ww.js";import"./button-Wa7HY-k0.js";import"./index-B8k91cqS.js";import"./Indicator-CzBNDDA8.js";import"./Button-Dvhri8ME.js";import"./loader-circle-CSceuMEL.js";import"./useReportStepDraft-BB7zSYP6.js";import"./useTranslation-Bwk8ef2J.js";import"./x-FRIF4CFG.js";import"./check-BUE_-PGu.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
