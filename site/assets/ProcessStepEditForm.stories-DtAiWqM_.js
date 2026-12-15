import{i as o}from"./iframe-q0WhMuJd.js";import{H as b}from"./store-BIzjFBnj.js";import{P as v}from"./ProcessStepEditForm-DvjXEPOv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CoXhEuIy.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CoPQ_Ex8.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-iTd7hzmK.js";import"./createLucideIcon-B6Bqyevd.js";import"./scale-BSLTuDIn.js";import"./flask-conical-DciKUnd4.js";import"./square-pen-G9_1Ir5b.js";import"./index-BuQn5R5Y.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B0WbnnP0.js";import"./form-provider-DP3-TDzz.js";import"./numeric-defaults-DQKumqOc.js";import"./form-DvP-fUsV.js";import"./slot-CklJry_t.js";import"./useRender-ppjRKn2R.js";import"./useRenderElement-BNez6mGm.js";import"./index.esm-NgmfjcwS.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BZWW0Ovb.js";import"./tooltip-core-CQ_XE8M1.js";import"./tooltip-BEzEo37V.js";/* empty css                 */import"./overlay-anchored-CznevVtV.js";import"./TooltipProvider-zX93iRbG.js";import"./ReactStore-BndZaRuA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BApRw-7F.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-aUSE7rvp.js";import"./with-selector-DekU50WY.js";import"./FloatingRootStore-DDVu3xzn.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./useAnimationFrame-BMx7XtIl.js";import"./useOnMount-D_fyzMOM.js";import"./useTimeout-h-atwNiu.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BCZCHHV2.js";import"./store-CIOaRZ9Q.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DqQEw2Jk.js";import"./useBaseUiId-Ba44lrUY.js";import"./safePolygon-C89XfYZP.js";import"./useFocus-BLaI9yyM.js";import"./usePopupHandleStore-CvsGHaDY.js";import"./FloatingPortalLite-P6RY5toE.js";import"./usePositioner-BYu3euXx.js";import"./DirectionContext-kptREd4i.js";import"./as-child-button-C8Sq_Q2s.js";import"./overlay-events-bXr20kjv.js";/* empty css                            */import"./PopoverPopup-DzhuZWny.js";import"./useButton-BE9lIOfk.js";import"./useTriggerFocusGuards-PKv1Fg0U.js";import"./useOpenInteractionType-C67Z91u4.js";import"./useValueChanged-B-E6eZMM.js";import"./inertValue-DxQrpCx0.js";import"./useTriggerSwitchTransition-eJUJqGRg.js";import"./useAnchoredPopupScrollLock-BaJL8unI.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DztKt7Xx.js";import"./PreviewCardPopup-BLfk-go0.js";import"./use-group-length-CKEw6p3c.js";import"./circle-question-mark-EsI80_Ok.js";import"./triangle-alert-Csr0d7Qt.js";import"./input-SJiShiMD.js";import"./field-presentation-m-wEsW1b.js";/* empty css                    */import"./textarea-autosize-CkF-h8gH.js";import"./textarea-autosize-DDczE3DS.js";import"./form-context-DoTHoG0H.js";import"./button-C72Tdk4Y.js";import"./index-B8k91cqS.js";import"./Indicator-CTBWqFBg.js";import"./Button-e-iYZW9X.js";import"./loader-circle-Dr8ajjn6.js";import"./useReportStepDraft-BgE5SC7g.js";import"./useTranslation-Chm3IC9c.js";import"./x-D2ISoifC.js";import"./check-BM14j_Kz.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
