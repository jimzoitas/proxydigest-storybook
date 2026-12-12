import{i as o}from"./iframe-DdmS-fNz.js";import{F as b}from"./store-DTojTlIH.js";import{P as v}from"./ProcessStepEditForm-BnlKsKjz.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DHzle0v9.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-FVzv_GP8.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BMu4_mDV.js";import"./createLucideIcon-sZc0XTcT.js";import"./scale-CuBTPUjx.js";import"./flask-conical-C0A52d_0.js";import"./square-pen-BKdSfojZ.js";import"./index-Venc2Z5m.js";import"./index-BrZxfEcW.js";import"./index-9ewbYbSk.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BeEwJYbK.js";import"./form-provider-aJEsqlay.js";import"./numeric-defaults-RYMSUR0g.js";import"./form-l43tpTkS.js";import"./slot-B8CyMhWz.js";import"./useRender-DRNtooV5.js";import"./useRenderElement-BMpJ4-5r.js";import"./index.esm-CtzVg6s5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CGxC39DB.js";import"./tooltip-core-DIWri2OU.js";import"./tooltip-DGqNeMzm.js";/* empty css                 */import"./overlay-anchored-BbdRVO5o.js";import"./TooltipProvider-BWKaQqUC.js";import"./ReactStore-BjOdhpGl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DEDLZVwP.js";import"./useIsoLayoutEffect-nsFW-ifx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-96i-_HtU.js";import"./with-selector-DKfxw9IY.js";import"./FloatingRootStore-WyvrXHat.js";import"./useOpenChangeComplete-DnMIqHce.js";import"./useAnimationFrame-BxQCaqRs.js";import"./useOnMount--sR7I9EZ.js";import"./useTimeout-DwSALQWL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-rFGGVKUU.js";import"./store-C_mmBHP9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-owg3GzKX.js";import"./useBaseUiId-B7-HydOK.js";import"./safePolygon-DwwnlKNs.js";import"./useFocus-BSf_NRRB.js";import"./usePopupHandleStore-Bk79M0hE.js";import"./FloatingPortalLite-BUSw-vav.js";import"./usePositioner-CktyjnpB.js";import"./DirectionContext-YCngWWIw.js";import"./as-child-button-x2oI9iym.js";import"./overlay-events-DWsxR_NU.js";/* empty css                            */import"./PopoverPopup-yUutKHJ2.js";import"./useButton-BXd4vNVj.js";import"./useTriggerFocusGuards-CBYNRgm3.js";import"./useOpenInteractionType-DYBqTGKi.js";import"./useValueChanged-Caa-4-pt.js";import"./inertValue-DkJS263h.js";import"./useTriggerSwitchTransition-CokvKyx1.js";import"./useAnchoredPopupScrollLock-vXgUsgqS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B7pQBrDG.js";import"./PreviewCardPopup-DdoDvMtN.js";import"./use-group-length-CbbMj1nT.js";import"./circle-question-mark-C7tiAT-U.js";import"./triangle-alert-BbDB5dUt.js";import"./input-YZpUIv4X.js";import"./field-presentation-DIdcWV8r.js";/* empty css                    */import"./textarea-autosize-B_KCR8v5.js";import"./textarea-autosize-CJTYOWC2.js";import"./form-context-CveKPKWg.js";import"./button-g6aL5LGX.js";import"./index-B8k91cqS.js";import"./Indicator-Cv9QlQjs.js";import"./Button-D8YUXeYk.js";import"./loader-circle-RMskxaMV.js";import"./useReportStepDraft-Wj6Wcgkb.js";import"./useTranslation-CgFcuHSU.js";import"./x-CNr1H2PK.js";import"./check-B0cQwKHL.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
