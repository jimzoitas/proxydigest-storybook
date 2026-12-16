import{i as o}from"./iframe-Cm8XDXTZ.js";import{H as b}from"./store-D90KbNR6.js";import{P as v}from"./ProcessStepEditForm-Ch_wlksn.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-Ba47YW2T.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DPRrUrJ_.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BkXAj2rh.js";import"./createLucideIcon-By-PM0Zb.js";import"./scale-DHw5invH.js";import"./flask-conical-Zf9RGC8t.js";import"./square-pen-C4f1U5vQ.js";import"./index-nr2TOmEY.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DMqXyUcK.js";import"./form-provider-CveIlvr9.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-CuBh3y_S.js";import"./slot-3deyUbQF.js";import"./useRender-4GSQzabl.js";import"./useRenderElement-D7iaB06C.js";import"./index.esm-DGBKMUgw.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-_2b2C27f.js";import"./tooltip-core-D_G1u1x1.js";import"./tooltip-Da9bHV03.js";/* empty css                 */import"./overlay-anchored-HErYarpx.js";import"./TooltipProvider-Debrp998.js";import"./ReactStore-Cx6cpOQ0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D2rMawbO.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CrggaeE8.js";import"./with-selector-DqwbUvDa.js";import"./FloatingRootStore-BALYy6iI.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./useAnimationFrame-XHleqANX.js";import"./useOnMount-B8gkOYIQ.js";import"./useTimeout-BlAYcMUM.js";import"./useTransitionStatus-BcVNt6sM.js";import"./store-CJZtUkBm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B29S8KL-.js";import"./useBaseUiId-Bf3Ir72F.js";import"./safePolygon-BZIlSUpC.js";import"./useFocus-CO-CoRGF.js";import"./usePopupHandleStore-C0j3Y4yr.js";import"./FloatingPortalLite-DFGxb4vE.js";import"./usePositioner-CzwRUkoV.js";import"./DirectionContext-CpxcLS4n.js";import"./as-child-button-B8etv9of.js";import"./overlay-events-c7RA8HHn.js";/* empty css                            */import"./PopoverPopup-C7liE7Qh.js";import"./useButton-C-4nx-XH.js";import"./useTriggerFocusGuards-8FGn7JSH.js";import"./useOpenInteractionType-COu2JRzR.js";import"./useValueChanged-7c5gkoeD.js";import"./inertValue-DY2d2EZi.js";import"./useTriggerSwitchTransition-3GeH5qV2.js";import"./useAnchoredPopupScrollLock-Cj3VEbSF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CU7WjHCR.js";import"./PreviewCardPopup-7AP-LYg3.js";import"./use-group-length-BPX66G11.js";import"./circle-question-mark-Bctcm_O9.js";import"./triangle-alert-DZVeXZnO.js";import"./input-BrjmYP9G.js";import"./field-presentation-DBMYzp1I.js";/* empty css                    */import"./textarea-autosize-m9Gi1p7s.js";import"./textarea-autosize-nTuDxq4L.js";import"./form-context-C-0iP48X.js";import"./button-BplgiA2a.js";import"./index-B8k91cqS.js";import"./Indicator-REpy4HqM.js";import"./Button-DZ_CYnzd.js";import"./loader-circle-BUcpWBb6.js";import"./useReportStepDraft-BpeVwRKD.js";import"./useTranslation-CekVV8LK.js";import"./x-KsEJq6Q_.js";import"./check-D9QzpFJh.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
