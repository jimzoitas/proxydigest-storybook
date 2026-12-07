import{i as o}from"./iframe-BGrT9lZR.js";import{F as b}from"./store-OGWPohum.js";import{P as v}from"./ProcessStepEditForm-Bhr0NX2i.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-NcsbcYpr.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CK4krkj6.js";import"./schemas-C5jySIcZ.js";import"./scale-BEtQdhUM.js";import"./createLucideIcon-y1ESCmxp.js";import"./flask-conical-GBXoCBL5.js";import"./square-pen-DdhLbV9S.js";import"./index-D0PuFYAE.js";import"./index-vtdEDIrG.js";import"./index-BOgj4Lza.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B5e6zMdU.js";import"./form-provider-BzpqbJ6s.js";import"./numeric-defaults-BpAJhb5R.js";import"./form-BRsOp4ZM.js";import"./slot-BaXxA86x.js";import"./useRender-CQ3RQ_P6.js";import"./useRenderElement-J7-_XUsp.js";import"./index.esm-DjPJBh0N.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Jq177RY-.js";import"./tooltip-core-D4zIjgjX.js";import"./tooltip-DaDPtZsD.js";/* empty css                 */import"./overlay-anchored-0vfdGTpR.js";import"./TooltipProvider-D0exuuYD.js";import"./ReactStore-NyIDmNVt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts--5wxbEi9.js";import"./useIsoLayoutEffect-B7VBsaQ3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BEgy7gra.js";import"./with-selector-B2m1xC0y.js";import"./FloatingRootStore-C5CB3yAJ.js";import"./useOpenChangeComplete-A6kGu3QE.js";import"./useAnimationFrame-2b7T2o62.js";import"./useOnMount-QUNqGTWE.js";import"./useTimeout-DDFQX-qs.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BJQ2RAW1.js";import"./store-CR3X1eyC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-5bIF4fX6.js";import"./useBaseUiId-BqLpP1rk.js";import"./safePolygon-CWvitoG4.js";import"./useFocus-BgANcu6J.js";import"./usePopupHandleStore-ouFs6UU4.js";import"./FloatingPortalLite-DYZHfB0g.js";import"./usePositioner-Cmbbwqdz.js";import"./DirectionContext-UGXugBhR.js";import"./as-child-button-BWrymgNx.js";import"./overlay-events-DjWGY3pA.js";/* empty css                            */import"./PopoverPopup-ClvrWjTw.js";import"./useButton-92_jVjmt.js";import"./useTriggerFocusGuards-SEk3Uhq4.js";import"./useOpenInteractionType-BE0a9R4I.js";import"./useValueChanged-28SNCFE8.js";import"./inertValue-6Z9n_Hc3.js";import"./useTriggerSwitchTransition-CHhOJGXI.js";import"./useAnchoredPopupScrollLock-DfCAA-LC.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CMEie4Nd.js";import"./PreviewCardPopup-BKC3CcOG.js";import"./use-group-length-DkWUJGTH.js";import"./circle-question-mark-B9btaw-P.js";import"./triangle-alert-R7bITEsF.js";import"./input-Bn68CBXf.js";import"./field-presentation-D-hk6Rtz.js";/* empty css                    */import"./textarea-autosize-DJs-XtDv.js";import"./textarea-autosize-DB2QlyEr.js";import"./form-context-BtH42TIQ.js";import"./button-CG82sPN0.js";import"./index-B8k91cqS.js";import"./Indicator-D57qsbgj.js";import"./Button-jU_UgGW-.js";import"./loader-circle-CXl8GWwt.js";import"./useReportStepDraft-CBOFaCe6.js";import"./useTranslation-CopEiDU8.js";import"./x-Bc-ajI6q.js";import"./check-BeKF-Bsm.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
