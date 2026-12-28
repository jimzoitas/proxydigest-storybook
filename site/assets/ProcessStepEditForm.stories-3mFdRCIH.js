import{i as o}from"./iframe-DKlsR6XM.js";import{G as b}from"./store-Dlmq3eYG.js";import{P as v}from"./ProcessStepEditForm-DpB_CEWv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-vD63KkAF.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CDygcEyl.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CynL15CL.js";import"./createLucideIcon-DBRTkUs4.js";import"./scale-COOb4bjj.js";import"./flask-conical-Ct8KBD9J.js";import"./square-pen-BdHv5SK5.js";import"./index-DRu0BCXw.js";import"./index-GGqXh_l6.js";import"./index-348cnJUU.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-ClbG9zIv.js";import"./form-provider-DHlpnGQW.js";import"./numeric-defaults-Da8AK_45.js";import"./form-CoHsRUYf.js";import"./slot-Cb5GdWSl.js";import"./useRender-C5TRkSna.js";import"./useRenderElement-CLiMMVEF.js";import"./index.esm-BGiajBN-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Dg88vvjE.js";import"./tooltip-core-DjKT9DXY.js";import"./tooltip-DAvNmfgR.js";/* empty css                 */import"./overlay-anchored-BaE_7ylf.js";import"./TooltipProvider-BXS_d8xg.js";import"./ReactStore-kZoI-mY9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B8-hUmJo.js";import"./useIsoLayoutEffect-BnKAN8VM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-WpFMeDJC.js";import"./with-selector-ZDleHz2A.js";import"./FloatingRootStore-9Ka4LwmZ.js";import"./useOpenChangeComplete-COoYurnW.js";import"./useAnimationFrame-BrkQX-qO.js";import"./useOnMount-Blrq9ERs.js";import"./useTimeout-DPjM2lmj.js";import"./useTransitionStatus-Ccnanaop.js";import"./store-DIkcYtr-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C23J5UFp.js";import"./useBaseUiId-JUgFtSut.js";import"./safePolygon-5ZjfpmVA.js";import"./useFocus--EDHH3Xx.js";import"./usePopupHandleStore-BgLJXJEX.js";import"./FloatingPortalLite-CWa64otq.js";import"./usePositioner-Cqb-8d5-.js";import"./DirectionContext-DYvfZaQG.js";import"./as-child-button--fCpuktF.js";import"./overlay-events-DEFZP970.js";/* empty css                            */import"./PopoverPopup-BB9m3Fqr.js";import"./useButton-BoQA8JIE.js";import"./useTriggerFocusGuards-LG7Kyl9W.js";import"./useOpenInteractionType-eUM3wgI6.js";import"./useValueChanged-DMpA857U.js";import"./inertValue-bcI31tuJ.js";import"./useTriggerSwitchTransition-37RRZfNJ.js";import"./useAnchoredPopupScrollLock-CnQuglCw.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BnikWYbh.js";import"./PreviewCardPopup-CGYByxft.js";import"./use-group-length-ByiyuQWZ.js";import"./circle-question-mark-CQ7XeYMo.js";import"./triangle-alert-zbVUCiLm.js";import"./input-CgFrjK3l.js";import"./field-presentation-B-Fg28Bs.js";/* empty css                    */import"./textarea-autosize-D8G1_2qY.js";import"./textarea-autosize-BN5eDM0A.js";import"./form-context-HPcs7K_N.js";import"./button-C0gnDAca.js";import"./index-B8k91cqS.js";import"./Indicator-D7nR2T5W.js";import"./Button-jdQXFJnG.js";import"./loader-circle-DXHvHqKA.js";import"./useReportStepDraft-DlEeGDSQ.js";import"./useTranslation-B_gB2kvX.js";import"./x-CH3sB2za.js";import"./check-BIWe_Eha.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
