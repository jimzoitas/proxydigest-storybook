import{i as o}from"./iframe-C9kyDLak.js";import{G as b}from"./store-B0WGU0lO.js";import{P as v}from"./ProcessStepEditForm-C5ciLvN6.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CXxjbWm8.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-B_hxw5i9.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BIakzeGM.js";import"./createLucideIcon-BILgxSsM.js";import"./scale-CtfM4JKe.js";import"./flask-conical-Mu9oFaVc.js";import"./square-pen-Cg5y1G3M.js";import"./index-DFU9QEBy.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-D_QozTQw.js";import"./form-provider-DFi2OCAO.js";import"./numeric-defaults-sbxQajHi.js";import"./form-DdeXB104.js";import"./slot-Bi1snk5R.js";import"./useRender-CmXNS3QQ.js";import"./useRenderElement-BV_AmwIZ.js";import"./index.esm-CmJkl_ga.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BAi-VNh2.js";import"./tooltip-core-D50xbv3i.js";import"./tooltip-BAy0_Fca.js";/* empty css                 */import"./overlay-anchored-up8ALpai.js";import"./TooltipProvider-BLACu6P5.js";import"./ReactStore-CelJSSQw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-wLgSaeYG.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-IuvzVBar.js";import"./with-selector--gA9x6SI.js";import"./FloatingRootStore-Dpaq3YOZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./useAnimationFrame-F7KqrRKg.js";import"./useOnMount-C6c1ulyM.js";import"./useTimeout-UlYdhenw.js";import"./useTransitionStatus-cpNJ4szW.js";import"./store-B0yV-_UQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./useBaseUiId-8DMnT8Xl.js";import"./safePolygon-BM8XI0bK.js";import"./useFocus-5Jw0WjqY.js";import"./usePopupHandleStore-BGYINiFi.js";import"./FloatingPortalLite-BYNWCx72.js";import"./usePositioner-DjPWyEAe.js";import"./DirectionContext-DpBnrGfh.js";import"./as-child-button-BlwIw7Yq.js";import"./overlay-events-Dei4ihli.js";/* empty css                            */import"./PopoverPopup-DFc8m11E.js";import"./useButton-CxKxErws.js";import"./useTriggerFocusGuards-Czh6Zh5T.js";import"./useOpenInteractionType-1l4PYFNY.js";import"./useValueChanged-SpsJ_4E-.js";import"./inertValue-DU7XpTPs.js";import"./useTriggerSwitchTransition-CaK9Bj1R.js";import"./useAnchoredPopupScrollLock-DyNFOU0x.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BoQ_ZN3e.js";import"./PreviewCardPopup-w-6oTZuL.js";import"./use-group-length-BFQXtP6n.js";import"./circle-question-mark-C8SISjyl.js";import"./triangle-alert-D2kcdd8g.js";import"./input-4CawXnah.js";import"./field-presentation-Cxx49MOv.js";/* empty css                    */import"./textarea-autosize-DTsMRLv3.js";import"./textarea-autosize-Bhyd7J_a.js";import"./form-context-8-qOImt2.js";import"./button-DmAYVjez.js";import"./index-B8k91cqS.js";import"./Indicator-CEU2MtLn.js";import"./Button-Cm3vApSL.js";import"./loader-circle-ujIf63bL.js";import"./useReportStepDraft-BD0v7Edm.js";import"./useTranslation-D9te7d5W.js";import"./x-BliQdbMT.js";import"./check-DUQEEa3X.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
