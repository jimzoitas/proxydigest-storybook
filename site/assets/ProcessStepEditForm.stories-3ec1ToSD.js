import{i as o}from"./iframe-jv1RVk8K.js";import{H as b}from"./store-DZYbYvxM.js";import{P as v}from"./ProcessStepEditForm-CfhSCTwH.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-h6jGZMI9.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D-3pE4LG.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BFQnbQZM.js";import"./createLucideIcon-SHkVSDFP.js";import"./scale-B6zGaTk2.js";import"./flask-conical-BhQbfNEs.js";import"./square-pen-D81eomm8.js";import"./index-BHg6W741.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Cs6T0g5n.js";import"./form-provider-k0bFmB_2.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-TN4h0ur7.js";import"./slot-CIs6jXcg.js";import"./useRender-C0cG7R_9.js";import"./useRenderElement-DVMNZezY.js";import"./index.esm-DP_1KDE8.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CqFjpYDo.js";import"./tooltip-core-DTGFK1zp.js";import"./tooltip-VIEKObbr.js";/* empty css                 */import"./overlay-anchored-BPuyjdFC.js";import"./TooltipProvider-BhbiXCNk.js";import"./ReactStore-ByQkorxl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-gfPtZQHB.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./useAnimationFrame-B5nNrgfE.js";import"./useOnMount-DjQ6ytR7.js";import"./useTimeout-Bymt7yvz.js";import"./useTransitionStatus-D1cWgm0N.js";import"./store-BLT_I0fS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CviKAiOV.js";import"./useBaseUiId-CqqwLf6j.js";import"./safePolygon-DJ2vt9Sh.js";import"./useFocus-xMVWv-4d.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./FloatingPortalLite-BZ_Go5Fm.js";import"./usePositioner-CeAlwALz.js";import"./DirectionContext-CJ8f5_-p.js";import"./as-child-button-B2j4vBTU.js";import"./overlay-events-BeEA6Z_6.js";/* empty css                            */import"./PopoverPopup-CXf3ab4z.js";import"./useButton-BTNRpA-9.js";import"./useTriggerFocusGuards-BtxW71lH.js";import"./useOpenInteractionType-BZEHztFK.js";import"./useValueChanged-B7EjYNKX.js";import"./inertValue-Bs6y77Op.js";import"./useTriggerSwitchTransition-Cj2VUIbn.js";import"./useAnchoredPopupScrollLock-CV6Wp38e.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-g9EfOMnT.js";import"./PreviewCardPopup-BRHRk71K.js";import"./use-group-length-CmggOzYl.js";import"./circle-question-mark-B9V_K28S.js";import"./triangle-alert-DYKue4eH.js";import"./input-DPGv67K-.js";import"./field-presentation-DPdnQEFz.js";/* empty css                    */import"./textarea-autosize-DcFoiWye.js";import"./textarea-autosize-vr9XwtW6.js";import"./form-context-CzwReWzT.js";import"./button-BoHQvrcg.js";import"./index-B8k91cqS.js";import"./Indicator-_a-CocVw.js";import"./Button-DsHkbG0m.js";import"./loader-circle-TNogmc9r.js";import"./useReportStepDraft-99cTgGr2.js";import"./useTranslation-DdOJ-Bzv.js";import"./x-D2GgdgO2.js";import"./check-Coq1AgQ1.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
