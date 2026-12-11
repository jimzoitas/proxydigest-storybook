import{i as o}from"./iframe-zfeMCeQO.js";import{F as b}from"./store-Bo_-py5W.js";import{P as v}from"./ProcessStepEditForm-CSlJ8tNu.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DZ4u1jVY.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CYTR785n.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C9PZTKXn.js";import"./createLucideIcon-LTe-CWuo.js";import"./scale-BiABqcH2.js";import"./flask-conical-CypM2Ipy.js";import"./square-pen-ZZep9I57.js";import"./index-BnRjwGKs.js";import"./index-DQ7cSNtn.js";import"./index-DgfIOGks.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-C7VHSGMm.js";import"./form-provider-7H3YEx8V.js";import"./numeric-defaults-ob1_9KxY.js";import"./form-CVThRIor.js";import"./slot-C00xcRTG.js";import"./useRender-DSUT71JG.js";import"./useRenderElement-B6WIWWUA.js";import"./index.esm-Q2sE1qJw.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-AXrF1ARD.js";import"./tooltip-core-B-5JuxcG.js";import"./tooltip-Dflf70jy.js";/* empty css                 */import"./overlay-anchored-DiiZpOFy.js";import"./TooltipProvider-DiRZMaQ0.js";import"./ReactStore-CINsi6-p.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B5PhrFQh.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DcJZltjV.js";import"./with-selector-C6bsjJA2.js";import"./FloatingRootStore-DAwZeNL5.js";import"./useOpenChangeComplete-C7-6S9NG.js";import"./useAnimationFrame-C2KrDMnx.js";import"./useOnMount-CDOjrfi0.js";import"./useTimeout-DBmYEyHS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DV1Gu-C7.js";import"./store-D8pH9lMn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-75i4NIWf.js";import"./useBaseUiId-0ZuXUbBo.js";import"./safePolygon-aKhQaV3J.js";import"./useFocus-Csm6JID8.js";import"./usePopupHandleStore-DNWHSuEt.js";import"./FloatingPortalLite-Ch97PvFl.js";import"./usePositioner-Df7FwWqt.js";import"./DirectionContext-BPYVrXcp.js";import"./as-child-button-DZaFIqKt.js";import"./overlay-events-DgOnciFZ.js";/* empty css                            */import"./PopoverPopup-BGSPjDzV.js";import"./useButton-CaWK90hu.js";import"./useTriggerFocusGuards-DLTN-O4E.js";import"./useOpenInteractionType-r3akDqz5.js";import"./useValueChanged-Cgv0m62H.js";import"./inertValue-C3XFVP4-.js";import"./useTriggerSwitchTransition-D31aLGWX.js";import"./useAnchoredPopupScrollLock-S9Fja9QF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BKHwi59G.js";import"./PreviewCardPopup-BJfITki9.js";import"./use-group-length-A2vxOMeF.js";import"./circle-question-mark-chT80OJa.js";import"./triangle-alert-D3Jsoi0P.js";import"./input-BKQ5uu_y.js";import"./field-presentation-Dr3n6dKl.js";/* empty css                    */import"./textarea-autosize-4CFGCGsa.js";import"./textarea-autosize-B6MPROuD.js";import"./form-context-Dj6XuYQX.js";import"./button-CzpKqr-9.js";import"./index-B8k91cqS.js";import"./Indicator-CP6GSsak.js";import"./Button-Ds7GrcJ-.js";import"./loader-circle-DIB4jhkl.js";import"./useReportStepDraft-Bv4ZQScy.js";import"./useTranslation-u_CTluFY.js";import"./x-ClSZl0Qe.js";import"./check-BOw2yYYC.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
