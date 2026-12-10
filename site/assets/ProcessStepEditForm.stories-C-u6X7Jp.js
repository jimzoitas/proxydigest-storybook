import{i as o}from"./iframe-D52HIzNA.js";import{F as b}from"./store-u_QbX3n9.js";import{P as v}from"./ProcessStepEditForm-BY9QSp0E.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BuPOIdFZ.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DXBXS1i5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CcOWYvL7.js";import"./createLucideIcon-5wMADCNS.js";import"./scale-DMvYCKqo.js";import"./flask-conical-5yGjgrP3.js";import"./square-pen-DX1S5RY3.js";import"./index-BMhGMCg9.js";import"./index-UBGslRZB.js";import"./index-C4sQyWl-.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-BaD2Iz4y.js";import"./form-provider-DXJUcEDR.js";import"./numeric-defaults-CmUSL4q5.js";import"./form-Cc94gPqp.js";import"./slot-C5X5g4bu.js";import"./useRender-BznO1try.js";import"./useRenderElement-3P22fAui.js";import"./index.esm-D83fbfcU.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-B8_jR6po.js";import"./tooltip-core-BYqtJPLe.js";import"./tooltip-gsx1-sDp.js";/* empty css                 */import"./overlay-anchored-Bs34pb1Z.js";import"./TooltipProvider-XEd42Q9R.js";import"./ReactStore-CGFEybf3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BNGTHD7g.js";import"./useIsoLayoutEffect-A2kRieax.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BC_cRVGU.js";import"./with-selector-C7sZOiS8.js";import"./FloatingRootStore-C6OqcoIE.js";import"./useOpenChangeComplete-k0Aat7aG.js";import"./useAnimationFrame-CZqsNbwH.js";import"./useOnMount-rNbKPzy4.js";import"./useTimeout-BpXq7kct.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DcFHpfdx.js";import"./store-DPSiH-yg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DF-bMjg5.js";import"./useBaseUiId-BK4dNp5-.js";import"./safePolygon-BQYilgtJ.js";import"./useFocus-D1DV0HPM.js";import"./usePopupHandleStore-lKBAt78W.js";import"./FloatingPortalLite-DWDg53cc.js";import"./usePositioner-ChNBaPSy.js";import"./DirectionContext-DslVTnxo.js";import"./as-child-button-CsrearLv.js";import"./overlay-events-BlWWV7jY.js";/* empty css                            */import"./PopoverPopup-Cre_jtzB.js";import"./useButton-SXOSi1lZ.js";import"./useTriggerFocusGuards-13AOvvkg.js";import"./useOpenInteractionType-mAH4Dv7C.js";import"./useValueChanged-BdHyllZK.js";import"./inertValue-B5_nbqQ5.js";import"./useTriggerSwitchTransition-LkCmisKy.js";import"./useAnchoredPopupScrollLock-CN_cBgHJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DLugN4tM.js";import"./PreviewCardPopup-BvpX80ln.js";import"./use-group-length--kbu4hGF.js";import"./circle-question-mark-DESltQ_8.js";import"./triangle-alert-DfuQ38nU.js";import"./input-Bmdo79Zc.js";import"./field-presentation-C7OnC9n4.js";/* empty css                    */import"./textarea-autosize-CQwHABbw.js";import"./textarea-autosize-CDb8_OXO.js";import"./form-context-Dm3nmYWz.js";import"./button-4vvihD4_.js";import"./index-B8k91cqS.js";import"./Indicator-C8MW6z1q.js";import"./Button-RFZ5MTK8.js";import"./loader-circle-D7fMcG78.js";import"./useReportStepDraft-D2VDNFWR.js";import"./useTranslation-DUZATo2i.js";import"./x-Y2ithLdF.js";import"./check-Vv99jh2x.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
