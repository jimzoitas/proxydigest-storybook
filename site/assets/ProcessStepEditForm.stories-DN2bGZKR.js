import{i as o}from"./iframe-BPeajDLF.js";import{F as b}from"./store-CAOIX9GZ.js";import{P as v}from"./ProcessStepEditForm-DRFVszqV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-Cims-PbM.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BvcB9xkQ.js";import"./schemas-C5jySIcZ.js";import"./scale-DQzfRiba.js";import"./createLucideIcon-CYtyuvSx.js";import"./flask-conical-DI7tHrE2.js";import"./square-pen-DTA1kr6M.js";import"./index-CjhHkHqV.js";import"./index-CD7VrWgK.js";import"./index-DuvcFJ_V.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-BkrXysM1.js";import"./form-provider-CI9-BJT2.js";import"./numeric-defaults-BpAJhb5R.js";import"./form-SetQRJ3k.js";import"./slot-Dwg1s8vz.js";import"./useRender-fAgiKdFq.js";import"./useRenderElement-D7Hz2IRQ.js";import"./index.esm-CMVHmk2Q.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-C_X8b--d.js";import"./tooltip-core-BVEC-hlr.js";import"./tooltip-DckIoRgs.js";/* empty css                 */import"./overlay-anchored-9ZarZm2z.js";import"./TooltipProvider-Dle0k0A_.js";import"./ReactStore-BCN7IvD0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-duFsaxk3.js";import"./useIsoLayoutEffect-DgIeVCz7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-iqALJC9V.js";import"./with-selector-BVNEvIi4.js";import"./FloatingRootStore-D0xu3179.js";import"./useOpenChangeComplete-C2mRIGpK.js";import"./useAnimationFrame--53RfyRP.js";import"./useOnMount-BJMNwSX5.js";import"./useTimeout-1N53RFpS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BB3V8fNI.js";import"./store-BQJGcbXi.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-GF1bH2Yx.js";import"./useBaseUiId-BfLjVErn.js";import"./safePolygon-C4_pyVsx.js";import"./useFocus-Bk7ZxzqV.js";import"./usePopupHandleStore-NRkMwCFw.js";import"./FloatingPortalLite-DnZjr2my.js";import"./usePositioner-BnfYURNs.js";import"./DirectionContext-CbveLoDu.js";import"./as-child-button-BZbsgavX.js";import"./overlay-events-BPgvZCUn.js";/* empty css                            */import"./PopoverPopup-YFO1e-sZ.js";import"./useButton-CskMvgoJ.js";import"./useTriggerFocusGuards-BkWIhZef.js";import"./useOpenInteractionType-eh_fdkT1.js";import"./useValueChanged-BYZon5JU.js";import"./inertValue-B6DEv2Aa.js";import"./useTriggerSwitchTransition-DBuVu8O_.js";import"./useAnchoredPopupScrollLock-DRiBcorH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-KXf-Q7SB.js";import"./PreviewCardPopup-CcuBfvyj.js";import"./use-group-length-_dguMu89.js";import"./circle-question-mark-D7O0Vsnb.js";import"./triangle-alert-FpNLTqaI.js";import"./input-13JlYtbB.js";import"./field-presentation-DslYEaJv.js";/* empty css                    */import"./textarea-autosize-BQOrljxU.js";import"./textarea-autosize-Bc4bp57U.js";import"./form-context-CfOE29pS.js";import"./button-cdMVW2MV.js";import"./index-B8k91cqS.js";import"./Indicator-BLISJSGm.js";import"./Button-CFFvQ2Ym.js";import"./loader-circle-LDK-Erxn.js";import"./useReportStepDraft-Bzkar1Uc.js";import"./useTranslation-CEtTCaPf.js";import"./x-cpB0CoeQ.js";import"./check-yZpLvehf.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
