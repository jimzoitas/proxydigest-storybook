import{i as o}from"./iframe-V06HJdK_.js";import{F as b}from"./store-CI_S1pWB.js";import{P as v}from"./ProcessStepEditForm-CvzP9ptr.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-D87raJGc.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CCsVd8dH.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C8c8bz4L.js";import"./createLucideIcon-DPWUeVTS.js";import"./scale-zT2Waeua.js";import"./flask-conical-CDkHShZY.js";import"./square-pen-DmtpDcaw.js";import"./index-DrVGk3ZW.js";import"./index-CWz8S3mx.js";import"./index-AWjvUj55.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-BO3HiSAW.js";import"./form-provider-Dw2ow3au.js";import"./numeric-defaults-CEb0hA8-.js";import"./form-JzKQbbxO.js";import"./slot-m27eK3Lc.js";import"./useRender-DpbXPDyf.js";import"./useRenderElement-BlP6vld-.js";import"./index.esm-B66kF-16.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CieeDDZ8.js";import"./tooltip-core-DafyK3Uh.js";import"./tooltip-CL_NaC1o.js";/* empty css                 */import"./overlay-anchored-BrlfKpvK.js";import"./TooltipProvider-Cg-_o9UF.js";import"./ReactStore-WgN2Loua.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DIkCOB6o.js";import"./useIsoLayoutEffect-t8Dv-PTp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ZzMua6RU.js";import"./with-selector-C746CyUb.js";import"./FloatingRootStore-D8VLIvXn.js";import"./useOpenChangeComplete-BnjwVmJV.js";import"./useAnimationFrame-CR9wg-Qk.js";import"./useOnMount-DZvbq-zy.js";import"./useTimeout-kkpHo-pI.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BU44-aeI.js";import"./store-INJir0Sv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BlcKJec_.js";import"./useBaseUiId-BZcoGFV5.js";import"./safePolygon-BX8t9mb0.js";import"./useFocus-qMpfn2x1.js";import"./usePopupHandleStore-CzVtlqgG.js";import"./FloatingPortalLite-BpzuB1Bb.js";import"./usePositioner-D3ENuDqn.js";import"./DirectionContext-BpjKQnTz.js";import"./as-child-button-DdHU4-JR.js";import"./overlay-events-Iqq70ZQI.js";/* empty css                            */import"./PopoverPopup-CBAgA5Lw.js";import"./useButton-ERvNOMVz.js";import"./useTriggerFocusGuards-BQU602pF.js";import"./useOpenInteractionType-DgLQXPun.js";import"./useValueChanged-B5GCCfOF.js";import"./inertValue-CXa8bl6j.js";import"./useTriggerSwitchTransition-WK0n2IrX.js";import"./useAnchoredPopupScrollLock-Cv6ubFhc.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-mB8MryDl.js";import"./PreviewCardPopup-tIwAQ1B3.js";import"./use-group-length-CjK5oS9b.js";import"./circle-question-mark-CxcAhFyE.js";import"./triangle-alert-DM8BGIAa.js";import"./input-CbKl5uqA.js";import"./field-presentation-BdLGSRdB.js";/* empty css                    */import"./textarea-autosize-DtDqyoVF.js";import"./textarea-autosize-9z8TUp0z.js";import"./form-context-B-gscJh_.js";import"./button-zAkBOzpY.js";import"./index-B8k91cqS.js";import"./Indicator-CWhK4kv6.js";import"./Button-r3vrc-BQ.js";import"./loader-circle-5BCGmSfJ.js";import"./useReportStepDraft-BW4S3SoP.js";import"./useTranslation-Co8rytab.js";import"./x-DmWMbhe0.js";import"./check-CutJiDhM.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
