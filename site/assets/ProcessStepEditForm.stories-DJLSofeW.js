import{i as o}from"./iframe-net_T0jR.js";import{F as b}from"./store-DVmGlUYy.js";import{P as v}from"./ProcessStepEditForm-CfLnPBw_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-kodGup5I.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Lo3yNDmN.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Docn3VRj.js";import"./createLucideIcon-ySfb_Ts9.js";import"./scale-CbjW6PRe.js";import"./flask-conical-Chd9AiV4.js";import"./square-pen-DeyTHhDG.js";import"./index-D4afthYS.js";import"./index-wTPs26Fs.js";import"./index-H0eOenwH.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-C5LCITJO.js";import"./form-provider-Bcz8AYtZ.js";import"./numeric-defaults-ob1_9KxY.js";import"./form-D5X3Spk3.js";import"./slot-DBqeVdGK.js";import"./useRender-Cb00mRMY.js";import"./useRenderElement-BKpEJYHh.js";import"./index.esm-BVYRWEpn.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BRg9UlgR.js";import"./tooltip-core-BwK7ltD6.js";import"./tooltip-DvD3h6B8.js";/* empty css                 */import"./overlay-anchored-DDDoHrHp.js";import"./TooltipProvider-nlG-06dD.js";import"./ReactStore-CbHi_Cr3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CffzR5Pa.js";import"./useIsoLayoutEffect-D9kI9QX9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DhkBlt-t.js";import"./with-selector-D_zzDilS.js";import"./FloatingRootStore-CbhWKFqI.js";import"./useOpenChangeComplete-CpDm3r58.js";import"./useAnimationFrame-DAcPO0BP.js";import"./useOnMount-NjcTu8LR.js";import"./useTimeout-DUF6Uu4t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BdGDmEmg.js";import"./store-Crj55sJ1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BJVYUQQy.js";import"./useBaseUiId-aLskPbeq.js";import"./safePolygon-gVApHBD8.js";import"./useFocus-DeNrYLOS.js";import"./usePopupHandleStore-BbEN-HKw.js";import"./FloatingPortalLite-BI2HGBhS.js";import"./usePositioner-DezxryFt.js";import"./DirectionContext-BfVZfbn1.js";import"./as-child-button-6vnY1gvf.js";import"./overlay-events-DzZYNSJq.js";/* empty css                            */import"./PopoverPopup-DE7kn3ft.js";import"./useButton-uGD5l5DG.js";import"./useTriggerFocusGuards-Bpy1mPaE.js";import"./useOpenInteractionType-BAyHUGz1.js";import"./useValueChanged-Dk5VUn_I.js";import"./inertValue-6LvUQQqk.js";import"./useTriggerSwitchTransition-Rpazw7E7.js";import"./useAnchoredPopupScrollLock-BrF25YHd.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-puOnZfch.js";import"./PreviewCardPopup-DOc_9S-_.js";import"./use-group-length-DVW7SwSl.js";import"./circle-question-mark-6dtZuKYd.js";import"./triangle-alert-De8sGaTP.js";import"./input-4F6oP26Z.js";import"./field-presentation-CBRxllYg.js";/* empty css                    */import"./textarea-autosize-D1kjZwS3.js";import"./textarea-autosize-Bij20dBK.js";import"./form-context-C3YvCVTQ.js";import"./button-D-62fnWo.js";import"./index-B8k91cqS.js";import"./Indicator-B43sHxcy.js";import"./Button-DLI6VhVP.js";import"./loader-circle-DX7qnagR.js";import"./useReportStepDraft-CncG0O9I.js";import"./useTranslation-CkKuXfGP.js";import"./x-Bpt9rFp_.js";import"./check-BzPaAghc.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
