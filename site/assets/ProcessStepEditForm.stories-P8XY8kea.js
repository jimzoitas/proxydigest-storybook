import{i as o}from"./iframe-BjvWPnyK.js";import{H as b}from"./store-BHwQXdd4.js";import{P as v}from"./ProcessStepEditForm-B--KexWl.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BhDQf9y0.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-UcGcJwwE.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BgczKLg9.js";import"./createLucideIcon-Cst-62XH.js";import"./scale-DWgDdmeA.js";import"./flask-conical-ZN09PvWj.js";import"./square-pen-D1WKUPe-.js";import"./index-R5mKHzwX.js";import"./index-BR426Zdn.js";import"./index-BNIh_lgU.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-bPmM0qLI.js";import"./form-provider-DdXNkuGh.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-BWQojdFP.js";import"./slot-DeEh5QDt.js";import"./useRender-5hwJWj-m.js";import"./useRenderElement-CUxYBNVD.js";import"./index.esm-D4NZQM-L.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DsJv4kiZ.js";import"./tooltip-core-DbJPrQpA.js";import"./tooltip-DWhsx1ZW.js";/* empty css                 */import"./overlay-anchored-CAWLfGyA.js";import"./TooltipProvider-DXJle5Rn.js";import"./ReactStore-CXZSuGts.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DmR8x-tc.js";import"./useIsoLayoutEffect-Jypue9m7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Csep_xQR.js";import"./with-selector-BfxszuUV.js";import"./FloatingRootStore-BJ3RDSmT.js";import"./useOpenChangeComplete-B0mV3NUQ.js";import"./useAnimationFrame-KE0rP50r.js";import"./useOnMount-QWsl7amc.js";import"./useTimeout-CG8Utu8N.js";import"./useTransitionStatus-C9Ma2ERp.js";import"./store-BYvbM3Jq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bpk55vz3.js";import"./useBaseUiId-BxgKKo5T.js";import"./safePolygon-CGDnFCJy.js";import"./useFocus-DeqVpcQJ.js";import"./usePopupHandleStore-D2Mi7w5A.js";import"./FloatingPortalLite-B5nuJI0h.js";import"./usePositioner-DZCb8KGW.js";import"./DirectionContext-CiXpF0HC.js";import"./as-child-button-DS75Nye9.js";import"./overlay-events-DF8aqJ2Z.js";/* empty css                            */import"./PopoverPopup-BE_kYOgj.js";import"./useButton-D4TaSAup.js";import"./useTriggerFocusGuards-CLjJVQEZ.js";import"./useOpenInteractionType-B_c1pxD5.js";import"./useValueChanged-CCLhPkH7.js";import"./inertValue-dwsUwOpw.js";import"./useTriggerSwitchTransition-DjIxh34m.js";import"./useAnchoredPopupScrollLock-BnI-olqs.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BN0baKtO.js";import"./PreviewCardPopup-IUUwqY8M.js";import"./use-group-length-BhnCW1W9.js";import"./circle-question-mark-BcbvYGgt.js";import"./triangle-alert-DYI6pk6G.js";import"./input-XtsTfUay.js";import"./field-presentation-DGsD8zYX.js";/* empty css                    */import"./textarea-autosize-wMU2nQI6.js";import"./textarea-autosize-q4HP2j0w.js";import"./form-context-BQDDnXUd.js";import"./button-Bue4b2zr.js";import"./index-B8k91cqS.js";import"./Indicator-BbUXynrK.js";import"./Button-Cx8JiHJ9.js";import"./loader-circle-Di1N_ncT.js";import"./useReportStepDraft-D47Oq3TU.js";import"./useTranslation-DQ-sntod.js";import"./x-LPDnvSpi.js";import"./check-NXqIVrE-.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
