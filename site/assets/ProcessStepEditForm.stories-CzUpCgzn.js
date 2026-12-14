import{i as o}from"./iframe-0dJlRYZZ.js";import{H as b}from"./store-DKYK2ryw.js";import{P as v}from"./ProcessStepEditForm-uK5F80-C.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CjcJhPv5.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CV2EfxtC.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CV6PzEd-.js";import"./createLucideIcon-CVjIjz0e.js";import"./scale-C9IZDSez.js";import"./flask-conical-BYgV4n8I.js";import"./square-pen-BF4y50C_.js";import"./index-CxaxU-Ku.js";import"./index-DS8CI1yP.js";import"./index-D8-ZDdEu.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BZE--mj-.js";import"./form-provider-wjdyi8UP.js";import"./numeric-defaults-Cin2B-GS.js";import"./form-CBde1RjW.js";import"./slot-B3SIkUMr.js";import"./useRender-CR5RJLhi.js";import"./useRenderElement-CtfoaApe.js";import"./index.esm-ClIMgYvI.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DwDUWlKr.js";import"./tooltip-core-C762EYpp.js";import"./tooltip-BJBlljd3.js";/* empty css                 */import"./overlay-anchored-CF8e8Fag.js";import"./TooltipProvider-DFCcIL8q.js";import"./ReactStore-CQrjhIGv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Crp4-T2R.js";import"./useIsoLayoutEffect-BUmkl9W7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BW83Wz31.js";import"./with-selector--FgN9Yh9.js";import"./FloatingRootStore-Cgbg79qz.js";import"./useOpenChangeComplete-CorKjXWM.js";import"./useAnimationFrame-CmnxM63w.js";import"./useOnMount-C0VX5Oeu.js";import"./useTimeout-9B4iuANR.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CnMSzv5o.js";import"./store-DEZ7v_so.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSZ2Tzyv.js";import"./useBaseUiId-w07AeG6P.js";import"./safePolygon-DhbdgVEQ.js";import"./useFocus-D15sRn4d.js";import"./usePopupHandleStore-gn5uD9Tq.js";import"./FloatingPortalLite-C20-Omii.js";import"./usePositioner-DVoHLx5w.js";import"./DirectionContext-BLqdx_EC.js";import"./as-child-button-DT9ZGg5U.js";import"./overlay-events-CRfTX8N5.js";/* empty css                            */import"./PopoverPopup-wQLt2AC3.js";import"./useButton-BrDcSRri.js";import"./useTriggerFocusGuards-DKe4CezV.js";import"./useOpenInteractionType-BF_2Daej.js";import"./useValueChanged-CcyQFOIq.js";import"./inertValue-CcvJbnC8.js";import"./useTriggerSwitchTransition-BWQXb8SB.js";import"./useAnchoredPopupScrollLock-DnkG7W_m.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BcOlzUwA.js";import"./PreviewCardPopup-jKHlwRBj.js";import"./use-group-length-YL8oUfPm.js";import"./circle-question-mark-BChddnBJ.js";import"./triangle-alert-qPpJ0gSJ.js";import"./input-BYhZsbmS.js";import"./field-presentation-qE0Gn61q.js";/* empty css                    */import"./textarea-autosize-DerRmTAn.js";import"./textarea-autosize-D3c63V6R.js";import"./form-context-Cl8p1apS.js";import"./button-CpHBDeAH.js";import"./index-B8k91cqS.js";import"./Indicator-nX8V-88i.js";import"./Button-BTwk_0Wm.js";import"./loader-circle-CHPRFdzp.js";import"./useReportStepDraft-DZS_I64G.js";import"./useTranslation-Clinlfny.js";import"./x-oZaE4Y8G.js";import"./check-CpS6JdUW.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
