import{i as o}from"./iframe-Tsz3BOw7.js";import{H as b}from"./store-CZG4saQ8.js";import{P as v}from"./ProcessStepEditForm-Ce-31SRy.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-D5rJ4_hP.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D016Yv3F.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-7HepYaLL.js";import"./createLucideIcon-BvhwlY7g.js";import"./scale-B2qkja4n.js";import"./flask-conical-ksBerk_Y.js";import"./square-pen-Crz3tNya.js";import"./index-zab7x4jT.js";import"./index-C0CxQZbJ.js";import"./index-pHsHdOw1.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Bjtoj5nQ.js";import"./form-provider-AtRWQ54o.js";import"./numeric-defaults-C4vUe1JI.js";import"./form-Jgp2IXcH.js";import"./slot-obfhoaMW.js";import"./useRender-C8TUQO-L.js";import"./useRenderElement-BbCd1vm-.js";import"./index.esm-DupuCbXI.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DW6StMr4.js";import"./tooltip-core-5vG7v4aL.js";import"./tooltip-Di0DLECR.js";/* empty css                 */import"./overlay-anchored-Dos-xnAC.js";import"./TooltipProvider-CzF3iW_r.js";import"./ReactStore-BOty-snv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BfeavavP.js";import"./useIsoLayoutEffect-B_YpnRto.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgWQ7rGG.js";import"./with-selector-BFo4V6xr.js";import"./FloatingRootStore-6nKvB2g1.js";import"./useOpenChangeComplete-DOdduOGy.js";import"./useAnimationFrame-DOdk_pzn.js";import"./useOnMount-CIIQdyk_.js";import"./useTimeout-_J6mcVv4.js";import"./useTransitionStatus-GdEYdZ1o.js";import"./store-sIn0nS2x.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CndMdOGW.js";import"./useBaseUiId-Cxw_7qiq.js";import"./safePolygon-DOjp4XDK.js";import"./useFocus-BtdqCX_g.js";import"./usePopupHandleStore-D13P7YC6.js";import"./FloatingPortalLite-CUFxe9Az.js";import"./usePositioner-Dv2uR0fQ.js";import"./DirectionContext-BwTMCTbf.js";import"./as-child-button-BK2LPT2l.js";import"./overlay-events-CA2dHOm2.js";/* empty css                            */import"./PopoverPopup-KOyz3g7s.js";import"./useButton-8UQxj3_f.js";import"./useTriggerFocusGuards-DbfiiCP0.js";import"./useOpenInteractionType-DyEBLcCA.js";import"./useValueChanged-GyeQSsL6.js";import"./inertValue-C89UoxsQ.js";import"./useTriggerSwitchTransition-Cqvt8jnD.js";import"./useAnchoredPopupScrollLock-BGZD9jKT.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DwY2E2pg.js";import"./PreviewCardPopup-WcCf8ryk.js";import"./use-group-length-BWHmMVte.js";import"./circle-question-mark-DlBywr7J.js";import"./triangle-alert-B9aMP49B.js";import"./input-D5vzopR-.js";import"./field-presentation-UQLp-bvi.js";/* empty css                    */import"./textarea-autosize-BsgbiYkx.js";import"./textarea-autosize-DKmvHFVB.js";import"./form-context-CBoN3fSE.js";import"./button-W5PMfcTO.js";import"./index-B8k91cqS.js";import"./Indicator-DXP-IBv7.js";import"./Button-B3M1EVkx.js";import"./loader-circle-CjlqrQPg.js";import"./useReportStepDraft-DPGLe1M8.js";import"./useTranslation-Ctc1-IGg.js";import"./x-BGMZNJZe.js";import"./check-DDPFHK2t.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
