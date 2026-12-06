import{i as o}from"./iframe-C5hSGEMd.js";import{F as b}from"./store-BOG8Ea1Y.js";import{P as v}from"./ProcessStepEditForm-DseuKT5u.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DV5butm0.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-okWT-gZu.js";import"./schemas-C5jySIcZ.js";import"./scale-_OoAGDtv.js";import"./createLucideIcon-C-mYzgRz.js";import"./flask-conical-7zIFdEvj.js";import"./square-pen-BoIKT_03.js";import"./index-4cH5fZTC.js";import"./index-vjK8kq8c.js";import"./index-DyeoQha9.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-D0iTnwr7.js";import"./form-provider-C6gAP9j3.js";import"./numeric-defaults-BpAJhb5R.js";import"./form-BOnH9H8P.js";import"./slot-2HwsrXjU.js";import"./useRender-D19_TQd8.js";import"./useRenderElement-91sbfstb.js";import"./index.esm-B00_LSRn.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-n2aFMNF0.js";import"./tooltip-core-YVDKcA_i.js";import"./tooltip-B-wYlXS1.js";/* empty css                 */import"./overlay-anchored-BoBW_I4X.js";import"./TooltipProvider-BQ7woYMx.js";import"./ReactStore-ZmOVDXYN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DuWnTpOt.js";import"./useIsoLayoutEffect-sf6Ri0Ko.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DgR67neW.js";import"./with-selector-BA9pvVkn.js";import"./FloatingRootStore-1LxXjCm2.js";import"./useOpenChangeComplete-Bb1ETHw5.js";import"./useAnimationFrame-DC8BapJk.js";import"./useOnMount-BXKNotY5.js";import"./useTimeout-DG2CBzix.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-bt27XNFw.js";import"./store-BdbGoYlY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-0coIDrWx.js";import"./useBaseUiId-DdbpgcLp.js";import"./safePolygon-DM3oE8uk.js";import"./useFocus-C2RIS6nG.js";import"./usePopupHandleStore-fLs6yxxb.js";import"./FloatingPortalLite-BzzZgH03.js";import"./usePositioner-DXi6UpkT.js";import"./DirectionContext-CtSI8MIl.js";import"./as-child-button-dfG98QUR.js";import"./overlay-events-B5uNlakC.js";/* empty css                            */import"./PopoverPopup-oCq594wR.js";import"./useButton-BrW_urCb.js";import"./useTriggerFocusGuards-D2bUOQUV.js";import"./useOpenInteractionType-td8pbZZB.js";import"./useValueChanged-CwexUIyj.js";import"./inertValue-CsRENXiM.js";import"./useTriggerSwitchTransition-9h5uRydJ.js";import"./useAnchoredPopupScrollLock-nZ4kqLD0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D1JuoYcv.js";import"./PreviewCardPopup-CC7OOk0n.js";import"./use-group-length-CwMQg-P5.js";import"./circle-question-mark-CexQPJoO.js";import"./triangle-alert-BS0HdVZq.js";import"./input-Cu4hAm6v.js";import"./field-presentation-C8IKIw6Z.js";/* empty css                    */import"./textarea-autosize-BhYM1NEv.js";import"./textarea-autosize-BvBP44ad.js";import"./form-context-B5Z7wvZz.js";import"./button-B9HOJWHP.js";import"./index-B8k91cqS.js";import"./Indicator-BB3hNJCf.js";import"./Button-2GwTIXBd.js";import"./loader-circle-Cqm_t5cU.js";import"./useReportStepDraft-DSS4C-BA.js";import"./useTranslation-D0XTi9tA.js";import"./x-Ba9pZCqh.js";import"./check-B8E1LM_2.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const ie=["Editable","Saving"];export{r as Editable,i as Saving,ie as __namedExportsOrder,re as default};
