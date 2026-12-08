import{i as o}from"./iframe-PRbeaco5.js";import{F as b}from"./store-BzMH-9QR.js";import{P as v}from"./ProcessStepEditForm-xBXHnRMR.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CHloZ80O.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BMJJc5eV.js";import"./schemas-C5jySIcZ.js";import"./scale-DHtRIMuS.js";import"./createLucideIcon-CrJ2zuZo.js";import"./flask-conical-BXSmUztC.js";import"./square-pen-DKW40BCi.js";import"./index-DouI9q8x.js";import"./index-C4Gi-GCc.js";import"./index-jo9OeEl_.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-dCG4qpUw.js";import"./form-provider-CbuEhq4N.js";import"./numeric-defaults-CmUSL4q5.js";import"./form-kNg6yveT.js";import"./slot-D2cVog1q.js";import"./useRender-Bspd7swU.js";import"./useRenderElement-BiO2GhgR.js";import"./index.esm-B-a3imiA.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-C4JDqAaS.js";import"./tooltip-core-Dw68MoSf.js";import"./tooltip-CCIq9GVD.js";/* empty css                 */import"./overlay-anchored-C-v508JL.js";import"./TooltipProvider-DisRIAy9.js";import"./ReactStore-DDk-dMBj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B-uZDyLN.js";import"./useIsoLayoutEffect-BY7vlNel.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Brz9BwYZ.js";import"./with-selector-BDARb9YH.js";import"./FloatingRootStore-CKsMIfhq.js";import"./useOpenChangeComplete-CCuOtL1o.js";import"./useAnimationFrame-CGM7pA9k.js";import"./useOnMount-BpCq994W.js";import"./useTimeout-CuNDBZ5I.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Bciy_NVo.js";import"./store-CavrCiL1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Lg8kfqFO.js";import"./useBaseUiId-CRbAULKe.js";import"./safePolygon-LThQOx9A.js";import"./useFocus-sTm8XJjG.js";import"./usePopupHandleStore-DWMfKEuC.js";import"./FloatingPortalLite-D5HC09Et.js";import"./usePositioner-B1OTMtp_.js";import"./DirectionContext-CvArcpet.js";import"./as-child-button-Ds7F5cFm.js";import"./overlay-events-KH0AwDSw.js";/* empty css                            */import"./PopoverPopup-CE0AazCJ.js";import"./useButton-BhexMqY1.js";import"./useTriggerFocusGuards-D4K1Bujo.js";import"./useOpenInteractionType-BRDdXRM2.js";import"./useValueChanged-B3CaI0hi.js";import"./inertValue-DqWXrZBd.js";import"./useTriggerSwitchTransition-Aq0BiQwl.js";import"./useAnchoredPopupScrollLock-A7jtI_AM.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B5232XgZ.js";import"./PreviewCardPopup-CMSQx4zk.js";import"./use-group-length-1bVsSzZK.js";import"./circle-question-mark-D5F6UPOf.js";import"./triangle-alert-CD7bGdjC.js";import"./input-DxXDNnRi.js";import"./field-presentation-BqZYzYh8.js";/* empty css                    */import"./textarea-autosize-DSfMlG03.js";import"./textarea-autosize-B8yuHea8.js";import"./form-context-IYtk57ey.js";import"./button-XOU6XfEY.js";import"./index-B8k91cqS.js";import"./Indicator-CYXjDA7y.js";import"./Button-CkhdXyTE.js";import"./loader-circle-DNfQmgEq.js";import"./useReportStepDraft-C_F9KURW.js";import"./useTranslation-VINno5yQ.js";import"./x-DdR3jSES.js";import"./check-c87rdus_.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
