import{i as o}from"./iframe-DzJC_pz5.js";import{F as b}from"./store-C89DISBs.js";import{P as v}from"./ProcessStepEditForm-BxwsATAE.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BI1VTZ54.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-D15mkPmk.js";import"./schemas-CZ5Z7o0w.js";import"./scale-C-lAMzts.js";import"./createLucideIcon-BpZ0CQ0g.js";import"./flask-conical-m51ARZWo.js";import"./square-pen-CsGZyofW.js";import"./index-CtgZryIr.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-CEOxDuy2.js";import"./form-provider-DrbpOho4.js";import"./numeric-defaults-DiayYBSE.js";import"./form-CNT7yHzo.js";import"./slot-DDZrYnvb.js";import"./useRender-Dz1yABgN.js";import"./useRenderElement-DI-VUEeH.js";import"./index.esm-Bofq8GDE.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Bcdm1gGu.js";import"./tooltip-core-CWk09Xq1.js";import"./tooltip-DyeMwdHe.js";/* empty css                 */import"./overlay-anchored-ZJQnzIUs.js";import"./TooltipProvider-nycc2gke.js";import"./ReactStore-BQtQpz1U.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B8AgFhvu.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BUmLZqAk.js";import"./with-selector-CX3UGRYx.js";import"./FloatingRootStore-n0L0dsXl.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./useAnimationFrame-BX10vh-K.js";import"./useOnMount-BSItqQ9r.js";import"./useTimeout-jQ2bNSMx.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./store-Bs9Xlo-v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-cxVSMg3j.js";import"./useBaseUiId-gQu3TFJH.js";import"./safePolygon-CqChea4Q.js";import"./useFocus-Cxo9_t6u.js";import"./usePopupHandleStore-J8YKADGY.js";import"./FloatingPortalLite-xZ1ua9D2.js";import"./usePositioner-CD5km3Ji.js";import"./DirectionContext-DbxmK-7G.js";import"./as-child-button-DkameqMW.js";import"./overlay-events-CqE5VsKh.js";/* empty css                            */import"./PopoverPopup-C2Pcj2PW.js";import"./useButton-HFbwFBBg.js";import"./useTriggerFocusGuards-C5T1QZ4F.js";import"./useOpenInteractionType-CbrZB51i.js";import"./useValueChanged-CBcNcRqB.js";import"./inertValue-e_XlmhIm.js";import"./useTriggerSwitchTransition-DfGaiZZH.js";import"./useAnchoredPopupScrollLock-C9Nv9TEl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BN5ohzPl.js";import"./PreviewCardPopup-CPQAhTtq.js";import"./use-group-length-D826URfB.js";import"./circle-question-mark-Ucq2Erni.js";import"./triangle-alert-BWnfbBT6.js";import"./input-Ct-p0Sxk.js";import"./field-presentation-BmEwL-Mr.js";/* empty css                    */import"./textarea-autosize-DfrWCIXD.js";import"./textarea-autosize-DzjxiUJ7.js";import"./form-context-DXeFQRYA.js";import"./button-SXdMF_4b.js";import"./index-B8k91cqS.js";import"./Indicator-EsYnUE34.js";import"./Button-CvTGm8Oy.js";import"./loader-circle-C-XQISZq.js";import"./useReportStepDraft-zqrPpZGR.js";import"./useTranslation-JlW_diyy.js";import"./x-DMKDY2Qd.js";import"./check-DbM2Lxgy.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
