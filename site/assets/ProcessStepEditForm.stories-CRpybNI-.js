import{i as o}from"./iframe-DjqVkIGm.js";import{H as b}from"./store-C_waRHVJ.js";import{P as v}from"./ProcessStepEditForm-B1ouui6L.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-cot5O3aF.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C7nkapK0.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-kjjcn8CI.js";import"./createLucideIcon-DKsQdsZT.js";import"./scale-C59qVOCD.js";import"./flask-conical-V5_ozSnd.js";import"./square-pen-CPQMW4N4.js";import"./index-fsksvWWx.js";import"./index-DZECthBy.js";import"./index-Dwiwsi9P.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-H7iJK8YA.js";import"./form-provider-COtltC4D.js";import"./numeric-defaults-Cin2B-GS.js";import"./form-CGgPbJbl.js";import"./slot-CbzBOEmY.js";import"./useRender-BscGWCka.js";import"./useRenderElement-U_wjagRk.js";import"./index.esm-BeOWbuLk.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-C99Fscnv.js";import"./tooltip-core-Dd1qLOOw.js";import"./tooltip-Bed0hSsO.js";/* empty css                 */import"./overlay-anchored-csP47GJP.js";import"./TooltipProvider-D7uTKanJ.js";import"./ReactStore-CyrAO9ma.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CRI5ejSJ.js";import"./useIsoLayoutEffect-DeabOPtx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cas6M3Af.js";import"./with-selector-BeQqAkkP.js";import"./FloatingRootStore-DEW4EcX1.js";import"./useOpenChangeComplete-HnBiRmoV.js";import"./useAnimationFrame-BpTrMx31.js";import"./useOnMount-DHidAWzD.js";import"./useTimeout-B4wAF9xm.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CrKzSSHL.js";import"./store-B0x9P7GC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CI0Rt5Hp.js";import"./useBaseUiId-B3pu0KQR.js";import"./safePolygon-Dbssx7yi.js";import"./useFocus-Dd4wQRFb.js";import"./usePopupHandleStore-C7aqjlX8.js";import"./FloatingPortalLite-B85f3kC2.js";import"./usePositioner-C6qyOxON.js";import"./DirectionContext-wrkiSe6i.js";import"./as-child-button-CrTUhggt.js";import"./overlay-events-DSrV8n4w.js";/* empty css                            */import"./PopoverPopup-RTw_goGH.js";import"./useButton-4NjYlnvQ.js";import"./useTriggerFocusGuards-CmY_sQ5t.js";import"./useOpenInteractionType-YOybJBlw.js";import"./useValueChanged-BQEGzuuh.js";import"./inertValue-ik1_vw6T.js";import"./useTriggerSwitchTransition-CzTWpQhU.js";import"./useAnchoredPopupScrollLock-BXboOwWU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BBV73ltW.js";import"./PreviewCardPopup-BSOTsN7k.js";import"./use-group-length-Ac-tZufj.js";import"./circle-question-mark-D4rpn99G.js";import"./triangle-alert-CReWrqX1.js";import"./input-DWVQnhYq.js";import"./field-presentation--lrIO-42.js";/* empty css                    */import"./textarea-autosize-v0HfpK-R.js";import"./textarea-autosize-CFE0STTZ.js";import"./form-context-CSz35F9R.js";import"./button-CqVONHFh.js";import"./index-B8k91cqS.js";import"./Indicator-D9zdcYyF.js";import"./Button-Defi7ezp.js";import"./loader-circle-DOjtDl9A.js";import"./useReportStepDraft-Bf87UrKP.js";import"./useTranslation-D6bxPkzf.js";import"./x-CdQNQcs2.js";import"./check-iYw0pQY0.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
