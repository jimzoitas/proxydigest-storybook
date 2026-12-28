import{i as o}from"./iframe-9vHCk13H.js";import{G as b}from"./store-8qqF5G2A.js";import{P as v}from"./ProcessStepEditForm-GGKMG3sh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CLluFnJV.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-yL_77rcM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-5BR2-EwA.js";import"./createLucideIcon-A_HrEFZl.js";import"./scale-B7MH0WJI.js";import"./flask-conical-DPyt0KpA.js";import"./square-pen-CWJWguYp.js";import"./index-DbkmQYNx.js";import"./index-CGT1Q1B9.js";import"./index-By3fwoPL.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DoBjb65Z.js";import"./form-provider-CZYNq5KR.js";import"./numeric-defaults-Da8AK_45.js";import"./form-DxblXBvw.js";import"./slot-CCdUBxXx.js";import"./useRender-CDvbVw0Z.js";import"./useRenderElement-CEoqrs7D.js";import"./index.esm-Drv5dF2H.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DeW-_EKo.js";import"./tooltip-core-BUD1kEtz.js";import"./tooltip-CqTY4WL7.js";/* empty css                 */import"./overlay-anchored-BJktcco9.js";import"./TooltipProvider-DXJ0kxbL.js";import"./ReactStore--AQB8Cjh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B1ItN28o.js";import"./useIsoLayoutEffect-CQrBOO-Q.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B3ojhhau.js";import"./with-selector-BUdXvU-T.js";import"./FloatingRootStore-Dc7dV7XM.js";import"./useOpenChangeComplete-CwmywebT.js";import"./useAnimationFrame-DWeSlrue.js";import"./useOnMount-CajhSXcq.js";import"./useTimeout-DAEBCcX4.js";import"./useTransitionStatus-lrg2kPqL.js";import"./store-Cw5y7qy9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DOs59A7I.js";import"./useBaseUiId-D55QBif9.js";import"./safePolygon-BTkWxA3y.js";import"./useFocus-D0UKeb47.js";import"./usePopupHandleStore-BmObOjAk.js";import"./FloatingPortalLite-CW617Qqm.js";import"./usePositioner-OW3Ekg1f.js";import"./DirectionContext-C9my5kYy.js";import"./as-child-button-CDoEiJtk.js";import"./overlay-events-B-WPAND6.js";/* empty css                            */import"./PopoverPopup-BxLxQHmm.js";import"./useButton-E6VPrajO.js";import"./useTriggerFocusGuards-UfFBiHV_.js";import"./useOpenInteractionType-CxGPxqUU.js";import"./useValueChanged-CPcEdqBt.js";import"./inertValue-Bpexw030.js";import"./useTriggerSwitchTransition-BZD1Xj5_.js";import"./useAnchoredPopupScrollLock-DqMKukz3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CmtvOZQJ.js";import"./PreviewCardPopup-t8UyU8QY.js";import"./use-group-length-BDOmD_uz.js";import"./circle-question-mark-BQO6_wss.js";import"./triangle-alert-DujIOAZl.js";import"./input-_2-M7cf-.js";import"./field-presentation-Dm4iESp0.js";/* empty css                    */import"./textarea-autosize-CPWsZFCi.js";import"./textarea-autosize-WlXwZOOC.js";import"./form-context-ChOJ9wlZ.js";import"./button-DBNs6GDU.js";import"./index-B8k91cqS.js";import"./Indicator-CdwS3qbN.js";import"./Button-Dvbs-xJ0.js";import"./loader-circle-C_AGyRu2.js";import"./useReportStepDraft-BYucsDif.js";import"./useTranslation-BV3drZF_.js";import"./x-DgS6NQbI.js";import"./check-hhJsmQx9.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const ne=["Editable","Saving"];export{r as Editable,i as Saving,ne as __namedExportsOrder,ie as default};
