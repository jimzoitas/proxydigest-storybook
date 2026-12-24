import{i as o}from"./iframe-3L7_7LHR.js";import{G as b}from"./store-6k3-m25R.js";import{P as v}from"./ProcessStepEditForm-D5PKUpVL.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CsLmeXTb.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BR7OuVaQ.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DL2-toHj.js";import"./createLucideIcon-CPNlauE0.js";import"./scale-Da84YvgG.js";import"./flask-conical-DhO9Vz_z.js";import"./square-pen-DtlhNNWb.js";import"./index-BNN4M3Xt.js";import"./index-COHnr3A7.js";import"./index-Iq1q-XVZ.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-7gArSNFf.js";import"./form-provider-Ctj_Ky10.js";import"./numeric-defaults-Da8AK_45.js";import"./form-CwbRfLVK.js";import"./slot-B16I6h2q.js";import"./useRender-BVWh1EBI.js";import"./useRenderElement-1Ny6Hd-v.js";import"./index.esm-Cn3aSeKW.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-igSeB1G2.js";import"./tooltip-core-Dz89fn4X.js";import"./tooltip-iUts3Ufc.js";/* empty css                 */import"./overlay-anchored-Isu_l5Pa.js";import"./TooltipProvider-BoV9AYA5.js";import"./ReactStore-Br5CSTVY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D2VQPsGt.js";import"./useIsoLayoutEffect-Dj5i0e14.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yGlQgNrO.js";import"./with-selector-BYz0uhQ3.js";import"./FloatingRootStore-CzHIYt_p.js";import"./useOpenChangeComplete-B4KQrfmH.js";import"./useAnimationFrame-WAH6I_IQ.js";import"./useOnMount-y89t_ybK.js";import"./useTimeout-f6eFu8_n.js";import"./useTransitionStatus-BLBj3FMS.js";import"./store-D6aVZDpV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ClI5Jyq8.js";import"./useBaseUiId-CihZpSfI.js";import"./safePolygon-mMIagJY0.js";import"./useFocus-C_D6XZtJ.js";import"./usePopupHandleStore-b1wJatGi.js";import"./FloatingPortalLite-w8f24ki7.js";import"./usePositioner-C6tSFcFh.js";import"./DirectionContext-Co71_NbG.js";import"./as-child-button-qO3U-90n.js";import"./overlay-events-BstHzKGe.js";/* empty css                            */import"./PopoverPopup-C8rob1Ey.js";import"./useButton-BYFWDpSg.js";import"./useTriggerFocusGuards-D6b_PmyJ.js";import"./useOpenInteractionType-iJk4jckL.js";import"./useValueChanged-t8MA0xVe.js";import"./inertValue-Cw-4psnB.js";import"./useTriggerSwitchTransition-Cfa_oIa0.js";import"./useAnchoredPopupScrollLock-BMbTJaFO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BGfDhCuK.js";import"./PreviewCardPopup-1Xfj2Sl0.js";import"./use-group-length-BshQDwMY.js";import"./circle-question-mark-Ci9TTs9u.js";import"./triangle-alert-CnPkOxGL.js";import"./input-Y5cLV-a4.js";import"./field-presentation-lXAW0bZY.js";/* empty css                    */import"./textarea-autosize-DQdX4Ofk.js";import"./textarea-autosize-DeSMGc7a.js";import"./form-context-NIlnGJAU.js";import"./button-BAVbvMcJ.js";import"./index-B8k91cqS.js";import"./Indicator-DcbEPD9n.js";import"./Button-BdJjgXau.js";import"./loader-circle-BnlduKG-.js";import"./useReportStepDraft-DnriXGr6.js";import"./useTranslation-DUXJ8vls.js";import"./x-yh6IsHGE.js";import"./check-bTPhc19-.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
