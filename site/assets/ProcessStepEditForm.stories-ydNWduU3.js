import{i as o}from"./iframe-DS38tlwA.js";import{G as b}from"./store-LBNuoH0U.js";import{P as v}from"./ProcessStepEditForm-DZW5t_s_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-D9H-x1Dx.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CMoXMjMO.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C7BkzSEe.js";import"./createLucideIcon-B5f6it8c.js";import"./scale-Bwazp1nf.js";import"./flask-conical-Drhagsn7.js";import"./square-pen-DhzUQm9U.js";import"./index-zkkMygtY.js";import"./index-woNNJcVp.js";import"./index-BVyozNeY.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Bru63e17.js";import"./form-provider-Jwqw45ZI.js";import"./numeric-defaults-sbxQajHi.js";import"./form-DOnKSGMV.js";import"./slot-GiT_7ipc.js";import"./useRender-CqMLDYTE.js";import"./useRenderElement-DhT0WgEh.js";import"./index.esm-BnSCzdbF.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BjbX2vod.js";import"./tooltip-core-DaTyxT8v.js";import"./tooltip-Bvq7jeRe.js";/* empty css                 */import"./overlay-anchored-CEahVMFd.js";import"./TooltipProvider-NevY1d4P.js";import"./ReactStore-wVlTanvr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-8kWFBmGR.js";import"./useIsoLayoutEffect-D3-usqtk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-nnyMRiJU.js";import"./with-selector-qgj8eU0E.js";import"./FloatingRootStore-DWTq_RwN.js";import"./useOpenChangeComplete-BH5pI6rK.js";import"./useAnimationFrame-BboKuPlh.js";import"./useOnMount-Dd8B6dOM.js";import"./useTimeout-Dzw9xdNq.js";import"./useTransitionStatus-CPuZAShk.js";import"./store-CXbDNlSx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BtW20yCi.js";import"./useBaseUiId-CU9BbGyA.js";import"./safePolygon-DSXWwRD2.js";import"./useFocus-gBsq5RNF.js";import"./usePopupHandleStore-D3MYV5ny.js";import"./FloatingPortalLite-BD1XrpWY.js";import"./usePositioner-NEsAVv8F.js";import"./DirectionContext-C3_Dp3lr.js";import"./as-child-button-GnJ08PrW.js";import"./overlay-events-DNZixeR7.js";/* empty css                            */import"./PopoverPopup-rFZgH1YX.js";import"./useButton-92HJYP5o.js";import"./useTriggerFocusGuards-r-TEy_U5.js";import"./useOpenInteractionType-BSeWQXSH.js";import"./useValueChanged-BPYmcgnx.js";import"./inertValue-BXKuiUe0.js";import"./useTriggerSwitchTransition-C7EGDkPU.js";import"./useAnchoredPopupScrollLock-BJSbU3Qn.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BQ6nMVlh.js";import"./PreviewCardPopup-CTdOFlJi.js";import"./use-group-length-6UDD42Fc.js";import"./circle-question-mark-CknfYPVs.js";import"./triangle-alert-B22vyaxc.js";import"./input-N-rqrL_F.js";import"./field-presentation-BMJhbCsc.js";/* empty css                    */import"./textarea-autosize-z9Tnk1qD.js";import"./textarea-autosize-DCpAJXdo.js";import"./form-context-PaEGH6zG.js";import"./button-C78Rqnnj.js";import"./index-B8k91cqS.js";import"./Indicator-BdA9YJG4.js";import"./Button-Dl31Z0Ob.js";import"./loader-circle-Cn1P_sLs.js";import"./useReportStepDraft-B4vtNfNk.js";import"./useTranslation-DZXuPg8t.js";import"./x-DomQn2ce.js";import"./check-DBKwjzsb.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
