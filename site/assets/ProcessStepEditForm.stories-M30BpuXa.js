import{i as o}from"./iframe-CXnYhzz-.js";import{H as b}from"./store-DrKDlAuV.js";import{P as v}from"./ProcessStepEditForm-DI7XYxqZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DoaIJ7pq.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Ck0bJyHM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-JrDTpABk.js";import"./createLucideIcon-DlduBTWi.js";import"./scale-C3VLX5V1.js";import"./flask-conical-CS7zA5xG.js";import"./square-pen-i3LVstB6.js";import"./index-CwzN9oRs.js";import"./index-CucM2qYI.js";import"./index-YuZ1QWHi.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-D4Zeuuq6.js";import"./form-provider-Bm8tLqAT.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-C4NcQOvd.js";import"./slot-BHSgueMH.js";import"./useRender-C2galfSA.js";import"./useRenderElement-Dr5eVdm1.js";import"./index.esm-3H83-Xl0.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Bcx45vFl.js";import"./tooltip-core-hiyZNGYc.js";import"./tooltip-Cns0moP2.js";/* empty css                 */import"./overlay-anchored-CNHmLH8b.js";import"./TooltipProvider-DfCIxUwc.js";import"./ReactStore-Lb_2LgTF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DeAuPcXp.js";import"./useIsoLayoutEffect-C2zTAI1Z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BZQocEW7.js";import"./with-selector-DND4qNyM.js";import"./FloatingRootStore-DIRl0Hfn.js";import"./useOpenChangeComplete-S_M_kr6C.js";import"./useAnimationFrame-C65UwOjl.js";import"./useOnMount-ChrU6pbd.js";import"./useTimeout-Cm_JTzde.js";import"./useTransitionStatus-DCO4wjXq.js";import"./store-Di4aUFHs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CTPp68Ji.js";import"./useBaseUiId-CwdNTltm.js";import"./safePolygon-D4xhceQI.js";import"./useFocus-C8WyOw4Q.js";import"./usePopupHandleStore-gpmOtGW4.js";import"./FloatingPortalLite-DJDfzpSJ.js";import"./usePositioner-CiZw8Cca.js";import"./DirectionContext-BmDSbdTo.js";import"./as-child-button-Y-tSewCi.js";import"./overlay-events-tjfmcksQ.js";/* empty css                            */import"./PopoverPopup-B0O2_HF3.js";import"./useButton-BkTd7prG.js";import"./useTriggerFocusGuards-jRsG18VH.js";import"./useOpenInteractionType-srpQxkY6.js";import"./useValueChanged-Cx0bcIEQ.js";import"./inertValue-y9d9UcLJ.js";import"./useTriggerSwitchTransition-BLmzNrKC.js";import"./useAnchoredPopupScrollLock-DeKl3dJ3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DUUBlrte.js";import"./PreviewCardPopup-Du-K0j3v.js";import"./use-group-length-DtO7fGJA.js";import"./circle-question-mark-CJrqsOQV.js";import"./triangle-alert-BJKJQkq6.js";import"./input-BSSje7eS.js";import"./field-presentation-C9_QNKkb.js";/* empty css                    */import"./textarea-autosize-DO4NVfAH.js";import"./textarea-autosize-CGuy3sFP.js";import"./form-context-CFyXDv7f.js";import"./button-4GG1tQQs.js";import"./index-B8k91cqS.js";import"./Indicator-DzDaDFIT.js";import"./Button-BPKTD9U8.js";import"./loader-circle-CszkR77U.js";import"./useReportStepDraft-DjpMluOr.js";import"./useTranslation-C7AthG-0.js";import"./x-BhNt1yox.js";import"./check-C49iJ12K.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
