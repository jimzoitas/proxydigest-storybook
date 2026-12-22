import{i as o}from"./iframe-CdrNzxbz.js";import{G as b}from"./store-iqG7xAEH.js";import{P as v}from"./ProcessStepEditForm-erZLDFG2.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CH4aBrZ8.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-T2wci2Qn.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DHUbxGve.js";import"./createLucideIcon-DHIYYEhu.js";import"./scale-B-_wGkHl.js";import"./flask-conical-Pn9m3dPj.js";import"./square-pen-B_rXWPJ9.js";import"./index-B69j4GKW.js";import"./index-CPO8H2r3.js";import"./index-CFPugEna.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-PEk6fwvE.js";import"./form-provider-SV069fGy.js";import"./numeric-defaults-sbxQajHi.js";import"./form-DTDuVHjs.js";import"./slot-DI6Rq4VR.js";import"./useRender-CuOTp6z7.js";import"./useRenderElement-DO47HeAi.js";import"./index.esm-DKdC0-uV.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Dgmf4cbM.js";import"./tooltip-core-kBep2ICu.js";import"./tooltip-BNT4cyii.js";/* empty css                 */import"./overlay-anchored-BvobTGSs.js";import"./TooltipProvider-fcQ3xOzU.js";import"./ReactStore-DB0BKsbq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CnUTA2QZ.js";import"./useIsoLayoutEffect-sX-TpW2v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DA7PeRlh.js";import"./with-selector-BV7pvjIQ.js";import"./FloatingRootStore-DwR2RkPr.js";import"./useOpenChangeComplete-C2GINt8o.js";import"./useAnimationFrame-BobLCPCK.js";import"./useOnMount-BBvqt76J.js";import"./useTimeout-Biw_-IYa.js";import"./useTransitionStatus-Cko40ta9.js";import"./store-8B0uVQex.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CuYQlG44.js";import"./useBaseUiId-BE5F3B6b.js";import"./safePolygon-Cli8lP8G.js";import"./useFocus-DmiwuYRK.js";import"./usePopupHandleStore-DJ8ehgLk.js";import"./FloatingPortalLite-CnU-FfGp.js";import"./usePositioner-5L5ONOOG.js";import"./DirectionContext-BTWO0dPR.js";import"./as-child-button-BshBAnLa.js";import"./overlay-events-BtiMOj-X.js";/* empty css                            */import"./PopoverPopup-By1x_G9e.js";import"./useButton-DTBWTUlJ.js";import"./useTriggerFocusGuards-DONdLbJV.js";import"./useOpenInteractionType-CqURdF_M.js";import"./useValueChanged-CoVnlUf6.js";import"./inertValue-Djxg7bFo.js";import"./useTriggerSwitchTransition-B-8Dt8vF.js";import"./useAnchoredPopupScrollLock-CyPDRNqY.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-TdKcmxrq.js";import"./PreviewCardPopup-Bl5xPu6t.js";import"./use-group-length-BEg2lY3l.js";import"./circle-question-mark-DQ_IlcLS.js";import"./triangle-alert-C8pk1djm.js";import"./input-S17ZJd7L.js";import"./field-presentation-YUiGr4yw.js";/* empty css                    */import"./textarea-autosize-7WsUyRKF.js";import"./textarea-autosize-B3jS6BnM.js";import"./form-context-CeD_HnR3.js";import"./button-B3oySqh9.js";import"./index-B8k91cqS.js";import"./Indicator-BMpLwc0w.js";import"./Button-hopFgkWB.js";import"./loader-circle-BfBfwljS.js";import"./useReportStepDraft-DyjTGGRb.js";import"./useTranslation-BorcN8Pp.js";import"./x-sYw1Ln8L.js";import"./check-BKchNxfa.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
