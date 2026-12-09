import{i as o}from"./iframe-B7IXMWwg.js";import{F as b}from"./store-CHFOkLrD.js";import{P as v}from"./ProcessStepEditForm-y-kI6Aqq.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DHkNz35e.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CGdstWa5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DWe7TBcx.js";import"./createLucideIcon-BasYUFmS.js";import"./scale-BJTrp1g8.js";import"./flask-conical-Cc-LIytt.js";import"./square-pen-DWXq0yBM.js";import"./index-9CytjSzg.js";import"./index-Bq5H0S8f.js";import"./index-CMbNDnbA.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B9aDl1h6.js";import"./form-provider-qNkSS3DX.js";import"./numeric-defaults-CmUSL4q5.js";import"./form-CPlvrrS4.js";import"./slot-CCPaPu1y.js";import"./useRender-CO_zsSq4.js";import"./useRenderElement-CqUEyVHp.js";import"./index.esm-Ct4RVez9.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-PSHJXGVI.js";import"./tooltip-core-nd007ks3.js";import"./tooltip-CLCqt0Xj.js";/* empty css                 */import"./overlay-anchored-Dmvq4kHd.js";import"./TooltipProvider-BYF_FbCe.js";import"./ReactStore-BeAJZISV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DfEDQ4pH.js";import"./useIsoLayoutEffect-Dz4mrs7I.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DDv5TfVw.js";import"./with-selector-CTXqf21p.js";import"./FloatingRootStore-tfsrM9_y.js";import"./useOpenChangeComplete-BA6poHOd.js";import"./useAnimationFrame-A0KrBL7n.js";import"./useOnMount-B6H1YElu.js";import"./useTimeout-mrhg2LMr.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCn15hfg.js";import"./store-B98-6tlw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CWQE_d3t.js";import"./useBaseUiId-CZXOX6yR.js";import"./safePolygon-ClMAk9t7.js";import"./useFocus-B4Uiz2DC.js";import"./usePopupHandleStore-CQCOiGMH.js";import"./FloatingPortalLite-B8bQKbM0.js";import"./usePositioner-B147A8Ii.js";import"./DirectionContext-Dc4Jy2Ff.js";import"./as-child-button-BMnh2rLI.js";import"./overlay-events-nx_zyjr6.js";/* empty css                            */import"./PopoverPopup-BXPt0MpT.js";import"./useButton-BjxGNfbt.js";import"./useTriggerFocusGuards-CQGYni5L.js";import"./useOpenInteractionType-BsRzFlAH.js";import"./useValueChanged-DgNTcbeq.js";import"./inertValue-C4lxd5IC.js";import"./useTriggerSwitchTransition-8Ro3kQvs.js";import"./useAnchoredPopupScrollLock-XDnOOSfx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DSsqTgBz.js";import"./PreviewCardPopup-D7NVAAOE.js";import"./use-group-length-DUwYE6aj.js";import"./circle-question-mark-KvgPTcTR.js";import"./triangle-alert-D8-aVt6Z.js";import"./input-lsynfASX.js";import"./field-presentation-CRR2ti7i.js";/* empty css                    */import"./textarea-autosize-CQU3MLZv.js";import"./textarea-autosize-C5E1G9qG.js";import"./form-context-UwzQLorD.js";import"./button-pqSN5u-B.js";import"./index-B8k91cqS.js";import"./Indicator-BUz957UP.js";import"./Button-CTlnC0G_.js";import"./loader-circle-WCiwWXO5.js";import"./useReportStepDraft-DdjGhhnx.js";import"./useTranslation-CIkD-zo7.js";import"./x-BrTvOrfR.js";import"./check-qw--Dt8h.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
