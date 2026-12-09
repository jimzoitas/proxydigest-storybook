import{i as o}from"./iframe-_56X44Hs.js";import{F as b}from"./store-wBsTLrv0.js";import{P as v}from"./ProcessStepEditForm-CXwscC-v.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-P5JEy7f-.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DfZ-5yYf.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CuJgm6nt.js";import"./createLucideIcon-7ScmQdiu.js";import"./scale-Dw8-zBnO.js";import"./flask-conical-CZcVc619.js";import"./square-pen-rorccJu2.js";import"./index-3_BTstaF.js";import"./index-DGhs7yDi.js";import"./index-VeCSKjXa.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B_RIcL-Y.js";import"./form-provider-D5ZSUfNz.js";import"./numeric-defaults-CmUSL4q5.js";import"./form-C8f2y_AY.js";import"./slot-C7xIrYtu.js";import"./useRender-CKPx4Mo2.js";import"./useRenderElement-CciWZo2i.js";import"./index.esm-DoQxAKKU.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CMLu3h1k.js";import"./tooltip-core-DuTg4EfL.js";import"./tooltip-CI4Cy1RW.js";/* empty css                 */import"./overlay-anchored-BsuD_CYm.js";import"./TooltipProvider-CXTiPFR2.js";import"./ReactStore-eHXzSb3z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DurYuqzJ.js";import"./useIsoLayoutEffect-Da_oLy_c.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPMcSHv5.js";import"./with-selector-DfPJafmd.js";import"./FloatingRootStore-BRHKexKJ.js";import"./useOpenChangeComplete-VP6subOx.js";import"./useAnimationFrame-BiNgyYES.js";import"./useOnMount-ClkAGJZC.js";import"./useTimeout--C7fZTn_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQgP_OjF.js";import"./store-zbUAYGh1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-9rKS0uL_.js";import"./useBaseUiId-zgs9yxdm.js";import"./safePolygon-Ds_rrs1q.js";import"./useFocus-BbZrdfp5.js";import"./usePopupHandleStore-OpmqdgWh.js";import"./FloatingPortalLite-CIEH7z7H.js";import"./usePositioner-WSIrxdQK.js";import"./DirectionContext-BSTFnwRP.js";import"./as-child-button-BqMbgzhs.js";import"./overlay-events-GoUfqAPT.js";/* empty css                            */import"./PopoverPopup-DlhuC5sL.js";import"./useButton-B7kTyOtu.js";import"./useTriggerFocusGuards-BJBXi-x4.js";import"./useOpenInteractionType-luVucKG8.js";import"./useValueChanged-HEK9YlTT.js";import"./inertValue-BiaxdMnb.js";import"./useTriggerSwitchTransition-CFQotKzh.js";import"./useAnchoredPopupScrollLock-Bgnut9fU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-_ksP5ewP.js";import"./PreviewCardPopup-BK-TkrDN.js";import"./use-group-length-1kZ0DaOY.js";import"./circle-question-mark-B1nDNFUp.js";import"./triangle-alert-CGoaGMGV.js";import"./input-BPNltuMy.js";import"./field-presentation-BnB5_9Rj.js";/* empty css                    */import"./textarea-autosize-CI11xB-k.js";import"./textarea-autosize-CeBK9Rq3.js";import"./form-context-CUpkIH4K.js";import"./button-D60qO0D7.js";import"./index-B8k91cqS.js";import"./Indicator-Cq4776vn.js";import"./Button-Drc50tda.js";import"./loader-circle-Bcg0gLrj.js";import"./useReportStepDraft-CoxxDUOZ.js";import"./useTranslation-BE2yY5cV.js";import"./x-DrXJhQKW.js";import"./check-rZtBOOdX.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
