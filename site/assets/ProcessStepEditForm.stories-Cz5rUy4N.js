import{i as o}from"./iframe-BaLKXTVZ.js";import{H as b}from"./store-BWucawYV.js";import{P as v}from"./ProcessStepEditForm-B5YCovZx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-C6jC0eGJ.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Ddcxpsl8.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BWg9d3tg.js";import"./createLucideIcon-DNtxnA9F.js";import"./scale-SUPh0i9x.js";import"./flask-conical-DOffW3Z1.js";import"./square-pen-BpSv7FyM.js";import"./index-DWb9dKIk.js";import"./index-BJYDNYpJ.js";import"./index-Br2N4uY4.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CJeXsPfa.js";import"./form-provider-B19U3DoK.js";import"./numeric-defaults-Cin2B-GS.js";import"./form-psCAbOQK.js";import"./slot-Bs3gdIOy.js";import"./useRender-o7cvgOlP.js";import"./useRenderElement-DAEH321m.js";import"./index.esm-BdPLmqOz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-C-tIpP5T.js";import"./tooltip-core-DcDTIxDm.js";import"./tooltip-DPTwCYTS.js";/* empty css                 */import"./overlay-anchored-BtgyVylC.js";import"./TooltipProvider-DG4KLwwF.js";import"./ReactStore-usIxXWEr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C-b8wyME.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DKOM7p2G.js";import"./with-selector-ClWjYI3R.js";import"./FloatingRootStore-gPLiuk2V.js";import"./useOpenChangeComplete-fLRC01VO.js";import"./useAnimationFrame-B_VK79Jr.js";import"./useOnMount-CcAT8FYF.js";import"./useTimeout-Cl7n1FGb.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CLJOv6ZZ.js";import"./store-D-ey7KI0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-LzBOYc3a.js";import"./useBaseUiId-CDQFHEGJ.js";import"./safePolygon-Ddrgy5sc.js";import"./useFocus-BYFBkbqC.js";import"./usePopupHandleStore-_vXMp92a.js";import"./FloatingPortalLite-CqBjlaBj.js";import"./usePositioner-cskJTQPz.js";import"./DirectionContext-DtHgm1Oz.js";import"./as-child-button-BRaJkXM5.js";import"./overlay-events-BmoaQhMf.js";/* empty css                            */import"./PopoverPopup-CyxHzk18.js";import"./useButton-4nJwHHGe.js";import"./useTriggerFocusGuards-1FE1DkFb.js";import"./useOpenInteractionType-r5bWtnQh.js";import"./useValueChanged-DBQCBTJI.js";import"./inertValue-NJw3_b3K.js";import"./useTriggerSwitchTransition-WZ8_fuAX.js";import"./useAnchoredPopupScrollLock-FFng4Ity.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BlWZcWLR.js";import"./PreviewCardPopup-ZMVC2bTf.js";import"./use-group-length-BSKxsxdC.js";import"./circle-question-mark-Dk0m1Mhg.js";import"./triangle-alert-Tm3P1cGy.js";import"./input-CBd2_d-b.js";import"./field-presentation-DDWwBHbW.js";/* empty css                    */import"./textarea-autosize-Z9Uy8cDT.js";import"./textarea-autosize-zSXrN6oV.js";import"./form-context-D2ANX8d1.js";import"./button-B92hx1v6.js";import"./index-B8k91cqS.js";import"./Indicator-B05hsvKN.js";import"./Button-B4fDcdFw.js";import"./loader-circle-iJ-0sdHe.js";import"./useReportStepDraft-BaW_tnAF.js";import"./useTranslation-1QZ8CRX8.js";import"./x-Dag6_9tZ.js";import"./check-DGoJPAKZ.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
