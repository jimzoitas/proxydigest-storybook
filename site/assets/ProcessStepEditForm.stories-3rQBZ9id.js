import{i as o}from"./iframe-BvKG2hmr.js";import{F as b}from"./store-DrIXchdA.js";import{P as v}from"./ProcessStepEditForm-BNMEnt1x.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DYy_vemd.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Y5Ruc313.js";import"./schemas-CZ5Z7o0w.js";import"./scale-DOvo2o-U.js";import"./createLucideIcon-7gZeaaV_.js";import"./flask-conical-B5jxRq02.js";import"./square-pen-BdHt7ITp.js";import"./index-wPg_C-N9.js";import"./index-CTRxjKYD.js";import"./index-DU9oJHbo.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-CZuXVZuR.js";import"./form-provider-BMsAS4DO.js";import"./numeric-defaults-DiayYBSE.js";import"./form-CUWsKkGv.js";import"./slot-DLbtRy8Y.js";import"./useRender-1rHdIjrU.js";import"./useRenderElement-D3syHyt7.js";import"./index.esm-vgPBTQph.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CMCYWGyK.js";import"./tooltip-core-ly6s9qGr.js";import"./tooltip-pz2QGGBm.js";/* empty css                 */import"./overlay-anchored-BWCz6oGM.js";import"./TooltipProvider-BD7NL93q.js";import"./ReactStore-BJA3loKW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BLsju6ow.js";import"./useIsoLayoutEffect-BYK1Xqk2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DroXvWRG.js";import"./with-selector-huFJEmNf.js";import"./FloatingRootStore-aY10jeDd.js";import"./useOpenChangeComplete-DJT7XDwD.js";import"./useAnimationFrame-DlNPZ51J.js";import"./useOnMount-BWrcHFFk.js";import"./useTimeout-Bz8Z_ki0.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D8PXNEVT.js";import"./store-CtHdYDeG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Cr94Wo-c.js";import"./useBaseUiId-CgG5Qfj8.js";import"./safePolygon-CvAX8Ztm.js";import"./useFocus-DdByACpW.js";import"./usePopupHandleStore-BNuX56hY.js";import"./FloatingPortalLite-GGq7c7sF.js";import"./usePositioner-BaKkcufY.js";import"./DirectionContext-CkVjLvmb.js";import"./as-child-button-6O4bFs2y.js";import"./overlay-events-I-lTTOe5.js";/* empty css                            */import"./PopoverPopup-BbnK6Pl2.js";import"./useButton-DxPmPj24.js";import"./useTriggerFocusGuards-Cbu_cTiR.js";import"./useOpenInteractionType-Cafj4Fjr.js";import"./useValueChanged-BZJCMJT2.js";import"./inertValue-B6Fdz9wQ.js";import"./useTriggerSwitchTransition-Bn2IWFBN.js";import"./useAnchoredPopupScrollLock-CF9dSKpk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ElhZfvuU.js";import"./PreviewCardPopup-BIi-Fvza.js";import"./use-group-length-CaOr7eob.js";import"./circle-question-mark-LaC-9Isg.js";import"./triangle-alert-M7A3dBVw.js";import"./input-Bp9FMVAf.js";import"./field-presentation-CgxxAyDD.js";/* empty css                    */import"./textarea-autosize-pJr3Iz8G.js";import"./textarea-autosize-TqUFMNEN.js";import"./form-context-CTXOxUVt.js";import"./button-DpIHx0d0.js";import"./index-B8k91cqS.js";import"./Indicator-Bxbksl2K.js";import"./Button-CiCv3OlE.js";import"./loader-circle-0Eu6bXo7.js";import"./useReportStepDraft-COH4_Fce.js";import"./useTranslation-BP-9cncP.js";import"./x-Uo6zkctG.js";import"./check-CvVjNfhs.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
