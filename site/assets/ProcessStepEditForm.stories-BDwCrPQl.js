import{i as o}from"./iframe-CSwKCiWt.js";import{H as b}from"./store-B-Tc_oeX.js";import{P as v}from"./ProcessStepEditForm-BlqqGlmt.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-B4eR2w2E.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Dq5mYixt.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BEbV7TvT.js";import"./createLucideIcon-BZC9mEID.js";import"./scale-Ctk3e7bE.js";import"./flask-conical-BGTJLSVu.js";import"./square-pen-D60zxd4R.js";import"./index-Df_tzK4w.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DF4DC8OV.js";import"./form-provider-CuNW28Kt.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-0JVmZa1W.js";import"./slot-DRVc6_wo.js";import"./useRender-s_W4wpPB.js";import"./useRenderElement-kaOlvAuP.js";import"./index.esm-BsFv7osW.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-C95Jz3bd.js";import"./tooltip-core-mKGs54bZ.js";import"./tooltip-DyMTG9ON.js";/* empty css                 */import"./overlay-anchored-C87AKvhu.js";import"./TooltipProvider-Dz88gdsC.js";import"./ReactStore-D0Jn7Jj9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bq_EJ1Po.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-zl6JG1AP.js";import"./with-selector-21yrGHp_.js";import"./FloatingRootStore-DD-hDvLi.js";import"./useOpenChangeComplete-D_4hoioE.js";import"./useAnimationFrame-B7hURQGq.js";import"./useOnMount-CcmD3yUM.js";import"./useTimeout-BnTMAoa1.js";import"./useTransitionStatus-6lOLz1jz.js";import"./store-B4TRBeOG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DL5quo_L.js";import"./useBaseUiId-DqpV9yvE.js";import"./safePolygon-Ce55h_tB.js";import"./useFocus-Ccisrb92.js";import"./usePopupHandleStore-DeBamNjF.js";import"./FloatingPortalLite-C9n4Y8ae.js";import"./usePositioner-BU9IMmTE.js";import"./DirectionContext-DQIb4_vh.js";import"./as-child-button-BI_bb3jP.js";import"./overlay-events-BCYgYueL.js";/* empty css                            */import"./PopoverPopup-nqciPSlk.js";import"./useButton-Dt-HHOtk.js";import"./useTriggerFocusGuards-BxE1dL5D.js";import"./useOpenInteractionType-Bkob4PZY.js";import"./useValueChanged-CAb8i_Up.js";import"./inertValue-DppvVQVl.js";import"./useTriggerSwitchTransition-B14HcAuI.js";import"./useAnchoredPopupScrollLock-BCKxW6Ur.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DKE3qUU1.js";import"./PreviewCardPopup-uEqvltQB.js";import"./use-group-length-CxVXp8Md.js";import"./circle-question-mark-BrxsO9Ix.js";import"./triangle-alert-CxKx-nmI.js";import"./input-nDSazCML.js";import"./field-presentation-D9wrM_vN.js";/* empty css                    */import"./textarea-autosize-E6HYbkl6.js";import"./textarea-autosize-CbLOXSjq.js";import"./form-context-B5HAeEDK.js";import"./button-4EPexUOk.js";import"./index-B8k91cqS.js";import"./Indicator-C7IwzMrO.js";import"./Button-DVwk6l0-.js";import"./loader-circle-DsPy03Kv.js";import"./useReportStepDraft-CKYhfu0v.js";import"./useTranslation-CLMz5yAZ.js";import"./x-BiE8t_tc.js";import"./check-CycDgzMV.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
