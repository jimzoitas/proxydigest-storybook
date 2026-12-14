import{i as o}from"./iframe-LJEozY43.js";import{H as b}from"./store-CQr84WiP.js";import{P as v}from"./ProcessStepEditForm-DzsbtxHV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-2BDaR5Ea.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C3dkH3Ey.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-hf7KVAx3.js";import"./createLucideIcon-YTYhaGKu.js";import"./scale-IYkGWIK4.js";import"./flask-conical-C8QXs4yV.js";import"./square-pen-C2FPUc97.js";import"./index-Dict9huG.js";import"./index-BupiwI5b.js";import"./index-fxMz_jEA.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DlVDZiVw.js";import"./form-provider-CYMlhrQj.js";import"./numeric-defaults-Cin2B-GS.js";import"./form-Dxz9VHFJ.js";import"./slot-wbB2Fa1C.js";import"./useRender-Df0Jv_VL.js";import"./useRenderElement-Co2KwXVL.js";import"./index.esm-BAIA-LWw.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BBlijA_t.js";import"./tooltip-core-DNhFln5J.js";import"./tooltip-DBHARqn8.js";/* empty css                 */import"./overlay-anchored-CJll62vk.js";import"./TooltipProvider-D3N6-BU3.js";import"./ReactStore-3xhFi5CP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dk1OIPUT.js";import"./useIsoLayoutEffect-E7CHOYlp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-gPJEHsQv.js";import"./with-selector-BLsMEFPa.js";import"./FloatingRootStore-BKPbHniG.js";import"./useOpenChangeComplete-DlzS8jFy.js";import"./useAnimationFrame-D5ZUIULg.js";import"./useOnMount-CY5gKTBz.js";import"./useTimeout-BOe9QgIO.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BMdrFcf-.js";import"./store-D4tEbWxG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BfEoZfqo.js";import"./useBaseUiId-qNGQFyYy.js";import"./safePolygon-BjOBlo91.js";import"./useFocus-DwbRY6r8.js";import"./usePopupHandleStore-Ck5eYjaX.js";import"./FloatingPortalLite-BfO1Yfct.js";import"./usePositioner-Cs4eD9X2.js";import"./DirectionContext-B4w9uAJA.js";import"./as-child-button-DB3YRV8r.js";import"./overlay-events-BLnaEGpK.js";/* empty css                            */import"./PopoverPopup-pd89Q3iM.js";import"./useButton-CASrFK9P.js";import"./useTriggerFocusGuards-BnxiOM9C.js";import"./useOpenInteractionType-CwqusuH2.js";import"./useValueChanged-lZxdCE1y.js";import"./inertValue-D4kbsgRb.js";import"./useTriggerSwitchTransition-qgHJowol.js";import"./useAnchoredPopupScrollLock-DUC30x_k.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ZcDY0DQ-.js";import"./PreviewCardPopup-C8zkM7aW.js";import"./use-group-length-Dd1_3Dtl.js";import"./circle-question-mark-DmMEGTss.js";import"./triangle-alert-TGg-9A5I.js";import"./input-CSCI6lPU.js";import"./field-presentation-wN1Z-j6k.js";/* empty css                    */import"./textarea-autosize-CBaJ551f.js";import"./textarea-autosize-Cr5HTAyl.js";import"./form-context-DI01tElP.js";import"./button-puBKs0UR.js";import"./index-B8k91cqS.js";import"./Indicator-pmvZgHL7.js";import"./Button-DUpvFOrb.js";import"./loader-circle-DRQQvWzG.js";import"./useReportStepDraft-cAjNqFls.js";import"./useTranslation-BmCmvF1T.js";import"./x-fH1mAwnh.js";import"./check-BCI_0C7X.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
