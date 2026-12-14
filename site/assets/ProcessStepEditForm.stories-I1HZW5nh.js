import{i as o}from"./iframe-DPaEzrMo.js";import{H as b}from"./store-BbvQrVP5.js";import{P as v}from"./ProcessStepEditForm-lKc3_l0k.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CVX6Vkle.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Dy77wOCD.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BxlrBRvh.js";import"./createLucideIcon-BUKqAUcn.js";import"./scale-DROag9qg.js";import"./flask-conical-BspOI0qo.js";import"./square-pen-DGlDgjrN.js";import"./index-DT25i65i.js";import"./index-CL9PZhoh.js";import"./index-DsHS2ARA.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-OpFbLVVm.js";import"./form-provider-Bnu1MCbv.js";import"./numeric-defaults-Cin2B-GS.js";import"./form-hAlj6JEF.js";import"./slot-CfHifDKF.js";import"./useRender-BKBvUHTq.js";import"./useRenderElement-CzBTMrVL.js";import"./index.esm-CTQ54-hZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-D_9pICa9.js";import"./tooltip-core-C5hq5CGZ.js";import"./tooltip-DhAr898j.js";/* empty css                 */import"./overlay-anchored-DiIe--BW.js";import"./TooltipProvider-D4_j30Zy.js";import"./ReactStore-oKRsxdVM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D0OCKYtD.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-qmJ0LJS4.js";import"./with-selector-BxC2Qqwv.js";import"./FloatingRootStore-CCrGa3Ey.js";import"./useOpenChangeComplete-CMFvBmYv.js";import"./useAnimationFrame-DW6jE8Sh.js";import"./useOnMount-DD-hxsCY.js";import"./useTimeout-8HAifabT.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CEjBXVWN.js";import"./store-C5vfKCrK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bwbc20dV.js";import"./useBaseUiId-B_fGnev6.js";import"./safePolygon-CPaApdWu.js";import"./useFocus-UTj37vlb.js";import"./usePopupHandleStore-BoNc2IqS.js";import"./FloatingPortalLite-D8_EBsrq.js";import"./usePositioner-DWWCUSqB.js";import"./DirectionContext-BKURTUlF.js";import"./as-child-button-CBGsZRqN.js";import"./overlay-events-Dl5uW7p6.js";/* empty css                            */import"./PopoverPopup-BjPUbyR0.js";import"./useButton-BcysyLJh.js";import"./useTriggerFocusGuards-kcY9JsI0.js";import"./useOpenInteractionType-Dx9BWY_Q.js";import"./useValueChanged-D8Fa4_kB.js";import"./inertValue-BrA86y3Z.js";import"./useTriggerSwitchTransition-B9SHfNSf.js";import"./useAnchoredPopupScrollLock-B5SqZsGx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZ0ConEe.js";import"./PreviewCardPopup-73Z3V_4l.js";import"./use-group-length-CKlCdi1s.js";import"./circle-question-mark-GYSl-3oy.js";import"./triangle-alert-C66MsAJ-.js";import"./input-DO6FJsiP.js";import"./field-presentation-p1BXopAB.js";/* empty css                    */import"./textarea-autosize-DM0tqlda.js";import"./textarea-autosize-C3Bm_3wP.js";import"./form-context-tFWZLO1I.js";import"./button-Dfz_NahZ.js";import"./index-B8k91cqS.js";import"./Indicator-C-5F1Ruc.js";import"./Button-CtqfX3Z5.js";import"./loader-circle-HGgp5TZB.js";import"./useReportStepDraft-CUt71YPb.js";import"./useTranslation-CeB10Srb.js";import"./x-BuVdj57K.js";import"./check-DYVDknI5.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
