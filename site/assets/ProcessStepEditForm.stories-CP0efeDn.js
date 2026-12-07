import{i as o}from"./iframe-Bz6VlTM5.js";import{F as b}from"./store-C8tagdPw.js";import{P as v}from"./ProcessStepEditForm-CDdcSKCJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-cRtGX-cR.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-sFkyl7oA.js";import"./schemas-C5jySIcZ.js";import"./scale-XYFC4vd4.js";import"./createLucideIcon-DN0Yxi88.js";import"./flask-conical-Ckiy-6u1.js";import"./square-pen-DQwzdx7O.js";import"./index-DjI-DzT6.js";import"./index-PnPoBRIJ.js";import"./index-_Lk4XSE6.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-DGq3F6cr.js";import"./form-provider-LfkjvAtS.js";import"./numeric-defaults-BpAJhb5R.js";import"./form-CxOnXgyo.js";import"./slot-CdP0RMwC.js";import"./useRender-zLFmNrWK.js";import"./useRenderElement-Yh9uWtZ9.js";import"./index.esm-BY36XGOf.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-iUkcopTn.js";import"./tooltip-core-iyq-ALCv.js";import"./tooltip-HTSWsHjh.js";/* empty css                 */import"./overlay-anchored-DHj41YCi.js";import"./TooltipProvider-DqNYgQaf.js";import"./ReactStore-BUKPsTo1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-d5lZahW3.js";import"./useIsoLayoutEffect-DAlU-S0Q.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DsgDuWnD.js";import"./with-selector-gJhQv1uF.js";import"./FloatingRootStore-B2b5Pyj6.js";import"./useOpenChangeComplete-18IiYclP.js";import"./useAnimationFrame-DK-Smtxy.js";import"./useOnMount-B85C_1At.js";import"./useTimeout-C7YPw5U4.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C4Jd5KEd.js";import"./store-DZNZGoWn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D-jY4A0m.js";import"./useBaseUiId-BWkuU6wJ.js";import"./safePolygon-DcZIKZUS.js";import"./useFocus-DoCP1WuT.js";import"./usePopupHandleStore-DwQ0Z6Kc.js";import"./FloatingPortalLite-IHfpEk45.js";import"./usePositioner-Ca0N6_TK.js";import"./DirectionContext-BXN5c0tO.js";import"./as-child-button-Dvla2ENN.js";import"./overlay-events-BpRK8F7I.js";/* empty css                            */import"./PopoverPopup-C3SJyr95.js";import"./useButton-nhuOPtwu.js";import"./useTriggerFocusGuards-D7RumUNF.js";import"./useOpenInteractionType-BhgnAg5V.js";import"./useValueChanged-rAtkSAaR.js";import"./inertValue-Di7kVbMR.js";import"./useTriggerSwitchTransition-imVXOgNG.js";import"./useAnchoredPopupScrollLock-DRIWyp0M.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BqMbBCT4.js";import"./PreviewCardPopup-CkgAdgkG.js";import"./use-group-length-D8XQcU5e.js";import"./circle-question-mark-CpIw4EV7.js";import"./triangle-alert-fZAr7Llx.js";import"./input-DfpMIb72.js";import"./field-presentation-DBZwfQlx.js";/* empty css                    */import"./textarea-autosize-C3fbZHF_.js";import"./textarea-autosize-iD5CaHTy.js";import"./form-context-BxrLohNH.js";import"./button-B9YEzHJm.js";import"./index-B8k91cqS.js";import"./Indicator-Cex1T2pU.js";import"./Button-BfQYqWB6.js";import"./loader-circle-CPF5cslY.js";import"./useReportStepDraft-BplbZJBA.js";import"./useTranslation-Cth2MGVf.js";import"./x-YVFBp9d5.js";import"./check-D52HS9gZ.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
