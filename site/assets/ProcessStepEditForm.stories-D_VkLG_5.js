import{i as o}from"./iframe-BpxSNXQT.js";import{F as b}from"./store-DnxXouI-.js";import{P as v}from"./ProcessStepEditForm-Cckyhass.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CK8CzR2L.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Bl8Veugb.js";import"./schemas-C5jySIcZ.js";import"./scale-CN11RSCD.js";import"./createLucideIcon-BylC0M_6.js";import"./flask-conical-WQFZmGuv.js";import"./square-pen-BprX99st.js";import"./index-DT5g1OOx.js";import"./index-DmhWoqyk.js";import"./index-m89MAQQK.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-BexMPMZO.js";import"./form-provider-LrOjIzWi.js";import"./numeric-defaults-BpAJhb5R.js";import"./form-BcINjsOb.js";import"./slot-BfVraWn5.js";import"./useRender-Dw_dWoCy.js";import"./useRenderElement-CGZ87hWy.js";import"./index.esm-Cp1bgz6Y.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BnO3wmva.js";import"./tooltip-core-D6z4hcUa.js";import"./tooltip-WnyUsUF-.js";/* empty css                 */import"./overlay-anchored-B-_8F0xh.js";import"./TooltipProvider-5orTJ1ZA.js";import"./ReactStore-Buf1Tid8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C0n-s-0x.js";import"./useIsoLayoutEffect-BJw6S96n.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DSEutR6f.js";import"./with-selector-BgzkUca2.js";import"./FloatingRootStore-CoqoZcJf.js";import"./useOpenChangeComplete-CZh81ZkJ.js";import"./useAnimationFrame-Bli3zfnv.js";import"./useOnMount-C5ZXo0Bq.js";import"./useTimeout-CsJyzOQ2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BKLD2Kqr.js";import"./store-Cj29hcZT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-dOjnuUFR.js";import"./useBaseUiId-_JTArf0L.js";import"./safePolygon-Dn8OyZ-c.js";import"./useFocus-BK5dQJaL.js";import"./usePopupHandleStore-DTUnkvuR.js";import"./FloatingPortalLite-oh7qJayn.js";import"./usePositioner-DqwQV4rT.js";import"./DirectionContext-B4RKPy2U.js";import"./as-child-button-CTP-7PDq.js";import"./overlay-events-BHlGXUuM.js";/* empty css                            */import"./PopoverPopup-RHy2kXSo.js";import"./useButton-DFnQYdAn.js";import"./useTriggerFocusGuards-DhWiZq5m.js";import"./useOpenInteractionType-DFOpZIGY.js";import"./useValueChanged-CdUjMCT8.js";import"./inertValue-Brx5O4FU.js";import"./useTriggerSwitchTransition-DKLYcWpy.js";import"./useAnchoredPopupScrollLock-DtKRXKc_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CPKIbBWt.js";import"./PreviewCardPopup-CFLAPaWZ.js";import"./use-group-length-waUaL0Mk.js";import"./circle-question-mark-DK3UDz7u.js";import"./triangle-alert-CHrSiPG3.js";import"./input-u_OMdZEs.js";import"./field-presentation-DQ6w8-mr.js";/* empty css                    */import"./textarea-autosize-C8LEXHGH.js";import"./textarea-autosize-CHcQhZq7.js";import"./form-context-BlIaYqYH.js";import"./button-l06hDKog.js";import"./index-B8k91cqS.js";import"./Indicator-DBNcB3hx.js";import"./Button-DRGRZgJt.js";import"./loader-circle-y2Q1si9w.js";import"./useReportStepDraft-xWzXf7Ky.js";import"./useTranslation-CN1HLCgM.js";import"./x-VbXfY3CF.js";import"./check-CbqxQP5u.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
