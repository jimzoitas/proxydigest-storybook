import{i as o}from"./iframe-C0FoCR23.js";import{F as b}from"./store-BDK1-5b1.js";import{P as v}from"./ProcessStepEditForm-zf0mv-3H.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-tdbm-pLP.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Bwe1pWGY.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CupbRBcr.js";import"./createLucideIcon-BP6UKf71.js";import"./scale-BN0HaMYm.js";import"./flask-conical-Bqz3AUiv.js";import"./square-pen-CPxQVqdb.js";import"./index-PGth53rt.js";import"./index-tTU760mz.js";import"./index-BPI728ZT.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DjgQHd3X.js";import"./form-provider-BocRRNPA.js";import"./numeric-defaults-RYMSUR0g.js";import"./form-qv0kA9X9.js";import"./slot-qEagNQNu.js";import"./useRender-CHekLByJ.js";import"./useRenderElement-LdMBvxG8.js";import"./index.esm-HNt3ad1I.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Crqv3wjN.js";import"./tooltip-core-B92RCrTg.js";import"./tooltip-8VSpfvKf.js";/* empty css                 */import"./overlay-anchored-vvuTOg2T.js";import"./TooltipProvider-ojRlM9Jc.js";import"./ReactStore-C0Bt12Mg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-i4KFnwWP.js";import"./useIsoLayoutEffect-9Cz8U2Jd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D6ZIvLhH.js";import"./with-selector-CRj0LiTC.js";import"./FloatingRootStore-D6L7QTWB.js";import"./useOpenChangeComplete-tTqqSdGP.js";import"./useAnimationFrame-DckN7Ta8.js";import"./useOnMount-CjDUf5-J.js";import"./useTimeout-f5oL63Jw.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ChjcFEAw.js";import"./store-DWB34Ue3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BZPVKsRP.js";import"./useBaseUiId-rxctyMXS.js";import"./safePolygon-OefaWxfa.js";import"./useFocus-Tw_aDOyg.js";import"./usePopupHandleStore-DSxjXeZP.js";import"./FloatingPortalLite-DGZvxhR_.js";import"./usePositioner-fwCiRTTv.js";import"./DirectionContext-ZGFRAgLY.js";import"./as-child-button-BUaBVQi6.js";import"./overlay-events-IRfI-WCh.js";/* empty css                            */import"./PopoverPopup-MKl54pH4.js";import"./useButton-B8ldOkwA.js";import"./useTriggerFocusGuards-0mqDESPO.js";import"./useOpenInteractionType-CVIWsn84.js";import"./useValueChanged-DCuN7M9F.js";import"./inertValue-BNwmayEt.js";import"./useTriggerSwitchTransition-Bd2D0eGd.js";import"./useAnchoredPopupScrollLock-DuNs-rIv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C3P40KXp.js";import"./PreviewCardPopup-AkOXIcyn.js";import"./use-group-length-_PFebIDN.js";import"./circle-question-mark-C-ys8oRD.js";import"./triangle-alert-BonKDA1D.js";import"./input-OXizZoBD.js";import"./field-presentation-DU98w2y4.js";/* empty css                    */import"./textarea-autosize-D_HLAsqd.js";import"./textarea-autosize-BjiT3vBS.js";import"./form-context-BPTT2uMj.js";import"./button-CpRHoWvN.js";import"./index-B8k91cqS.js";import"./Indicator-BXLSYbXG.js";import"./Button-CB3pVdVx.js";import"./loader-circle-B7E07ZtJ.js";import"./useReportStepDraft-BIxK8BrS.js";import"./useTranslation-C0DSir4d.js";import"./x-CZxCILb6.js";import"./check-C6awMkdt.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
