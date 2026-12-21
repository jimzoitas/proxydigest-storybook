import{i as o}from"./iframe-DgB6_TQn.js";import{G as b}from"./store-C06mwmbH.js";import{P as v}from"./ProcessStepEditForm-_ezpnfYa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CeZ63UvM.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-_ixJQlk5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BXxZRkDI.js";import"./createLucideIcon-CtGtz6aO.js";import"./scale-B3vl1Lxu.js";import"./flask-conical-DF-rwV7P.js";import"./square-pen-DQqtZU_2.js";import"./index-CB-oVAzM.js";import"./index-DK8n_Vxq.js";import"./index-Pet-nxD3.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CxjuUNKq.js";import"./form-provider-DWP7PESH.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-7rWCRRnb.js";import"./slot-B-a1lyxB.js";import"./useRender-puqXFuZz.js";import"./useRenderElement-L_-yD4f7.js";import"./index.esm-BBPL6Wqi.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DcHvJcLn.js";import"./tooltip-core-DBIxZcEv.js";import"./tooltip-D1wMXNpW.js";/* empty css                 */import"./overlay-anchored-BFI41QQi.js";import"./TooltipProvider-nxcAsF1S.js";import"./ReactStore-SLjl9BE6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cw7sl8gW.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CSF73IXJ.js";import"./with-selector-BNsFD6wy.js";import"./FloatingRootStore-Djryj_2k.js";import"./useOpenChangeComplete-BVDd5HP9.js";import"./useAnimationFrame-SQxk_Z1v.js";import"./useOnMount-BgM4xoak.js";import"./useTimeout-DppTVTR8.js";import"./useTransitionStatus-CLHSlF_w.js";import"./store-Er4ncidu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-3Oslc7er.js";import"./useBaseUiId-3pqkkew4.js";import"./safePolygon-fv21I3f9.js";import"./useFocus-f93FTCpx.js";import"./usePopupHandleStore-Cqg31e2n.js";import"./FloatingPortalLite-DgVVKKJJ.js";import"./usePositioner-BEY3sxSO.js";import"./DirectionContext-35IpxPxF.js";import"./as-child-button-BYyan-IG.js";import"./overlay-events-DUu59deQ.js";/* empty css                            */import"./PopoverPopup-DqC6X8Z3.js";import"./useButton-CMZIgM82.js";import"./useTriggerFocusGuards-Dgxd4b-R.js";import"./useOpenInteractionType-D1pORXKQ.js";import"./useValueChanged-X3I7t8G5.js";import"./inertValue-DgcyocPg.js";import"./useTriggerSwitchTransition-Bs4Y7QFx.js";import"./useAnchoredPopupScrollLock-CV6L1F3n.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B1wa5CWY.js";import"./PreviewCardPopup-CijEOUFz.js";import"./use-group-length-VSFPvlKD.js";import"./circle-question-mark-DjxNENCu.js";import"./triangle-alert-Dxd_4khS.js";import"./input-9VMnf-bU.js";import"./field-presentation-DOPx9qvk.js";/* empty css                    */import"./textarea-autosize-DGciTszP.js";import"./textarea-autosize-B96vVdEy.js";import"./form-context-DL-7R-g7.js";import"./button-Di__WzA_.js";import"./index-B8k91cqS.js";import"./Indicator-CknyrcL2.js";import"./Button-CeAO5RHw.js";import"./loader-circle-DW3M_S2k.js";import"./useReportStepDraft-u9HRfqF1.js";import"./useTranslation-BJFojVGK.js";import"./x-qDFVgAhg.js";import"./check-0JizNWcx.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
