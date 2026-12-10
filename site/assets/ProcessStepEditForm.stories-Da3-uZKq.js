import{i as o}from"./iframe-BhKa0GNu.js";import{F as b}from"./store-D5hv2GAM.js";import{P as v}from"./ProcessStepEditForm-CihE2_VH.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BUfoLJfu.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CtUFF23R.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DLQ3emIP.js";import"./createLucideIcon-BwX9JT-m.js";import"./scale-DQH8ShJw.js";import"./flask-conical-BitMATP6.js";import"./square-pen-CILSqn5l.js";import"./index-n-VV2Ayk.js";import"./index-C_3Wkv_i.js";import"./index-CcSskDXK.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-CzvtHya3.js";import"./form-provider--gr9BvUU.js";import"./numeric-defaults-CmUSL4q5.js";import"./form-rApDoYII.js";import"./slot-DyRs1ZqT.js";import"./useRender-Chyj5-Zg.js";import"./useRenderElement-5fdFf-l4.js";import"./index.esm-BQoS5KXe.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Dwm9ZlbF.js";import"./tooltip-core-Lr4Aw1w1.js";import"./tooltip-CLJs9ydg.js";/* empty css                 */import"./overlay-anchored-qXnlpAbX.js";import"./TooltipProvider-D0wq_3jc.js";import"./ReactStore-CvHCnpj9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bz69Grpi.js";import"./useIsoLayoutEffect-DvAeRvgl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C9FsSXtY.js";import"./with-selector-D76mLH9U.js";import"./FloatingRootStore-DVe5wp24.js";import"./useOpenChangeComplete-kuUdN9_i.js";import"./useAnimationFrame-DV8Kk6ex.js";import"./useOnMount-D93ZSx1R.js";import"./useTimeout-B3EjDRAO.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCL0Hog4.js";import"./store-bwDXshci.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-bi8NAT9g.js";import"./useBaseUiId-B7Zp4TeC.js";import"./safePolygon-CI3AlAMh.js";import"./useFocus-BzZKnyfm.js";import"./usePopupHandleStore-CMLcGYGM.js";import"./FloatingPortalLite-DYJBHt_4.js";import"./usePositioner-B8huDF1S.js";import"./DirectionContext-C78ilktf.js";import"./as-child-button-BZQvHMl5.js";import"./overlay-events-BrflWSSd.js";/* empty css                            */import"./PopoverPopup-Db_cX5ib.js";import"./useButton-DZ6D0Hct.js";import"./useTriggerFocusGuards-I49Xb1d5.js";import"./useOpenInteractionType-C-5wci9n.js";import"./useValueChanged-B-hL8IzN.js";import"./inertValue-yPW4rS82.js";import"./useTriggerSwitchTransition-DPVWoFH5.js";import"./useAnchoredPopupScrollLock-Csf58eBv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CeNmQ-Iq.js";import"./PreviewCardPopup-D_xPwHWe.js";import"./use-group-length-DlMqwaOj.js";import"./circle-question-mark-D2F1eRCH.js";import"./triangle-alert-Dwn1qeMs.js";import"./input--Qw4xwV8.js";import"./field-presentation-a1sHe1b6.js";/* empty css                    */import"./textarea-autosize-HtyNBkSA.js";import"./textarea-autosize-CoHZSTBh.js";import"./form-context-DLphAuxk.js";import"./button-Bss3dwAf.js";import"./index-B8k91cqS.js";import"./Indicator-ttyUKMEP.js";import"./Button-Dz92-CQ8.js";import"./loader-circle-qoaSIgfG.js";import"./useReportStepDraft-g3vhSlP1.js";import"./useTranslation-ClvjTTwI.js";import"./x-Cw9JGsau.js";import"./check-Dhc74TfD.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
