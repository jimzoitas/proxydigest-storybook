import{i as o}from"./iframe-DB1jACKI.js";import{H as b}from"./store-DA4Y6qsk.js";import{P as v}from"./ProcessStepEditForm-BoAoohKf.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BajpFFv9.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DXamingg.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DMBjiea2.js";import"./createLucideIcon-BELevFOz.js";import"./scale-4uqQwekD.js";import"./flask-conical-DU_9YnUR.js";import"./square-pen-BpqWaOj_.js";import"./index-Db52X45j.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-D7kMXpU6.js";import"./form-provider-BL68QzpU.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-ik0RldK5.js";import"./slot-DdlWe0cK.js";import"./useRender-GUUkZQ3s.js";import"./useRenderElement-DV94N1za.js";import"./index.esm-fpp5uoz5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DGXhMcnZ.js";import"./tooltip-core-cTCs6LCd.js";import"./tooltip-D_WhZMmP.js";/* empty css                 */import"./overlay-anchored-XMyps_Cs.js";import"./TooltipProvider-DC4UeEgD.js";import"./ReactStore-DTIa0gq2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BbrdaB8F.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgYh1FnP.js";import"./with-selector-1JxoSEai.js";import"./FloatingRootStore--LUGtixD.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./useAnimationFrame-B6p2IlV2.js";import"./useOnMount-DIdLK7j7.js";import"./useTimeout-DjbdSKQy.js";import"./useTransitionStatus-6_pzLKnk.js";import"./store-Ba86JWYk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D4Drpnuv.js";import"./useBaseUiId-BW76iwe0.js";import"./safePolygon-DhY_Tslt.js";import"./useFocus-Da26qj62.js";import"./usePopupHandleStore-CtSwnvcY.js";import"./FloatingPortalLite-Do-gFEHF.js";import"./usePositioner-DcLHBHIU.js";import"./DirectionContext-DcGCmC4x.js";import"./as-child-button-BxNWjRBz.js";import"./overlay-events-UTKjizEs.js";/* empty css                            */import"./PopoverPopup-r1zfY2vQ.js";import"./useButton-C2xU1xaP.js";import"./useTriggerFocusGuards-WfbwHaSC.js";import"./useOpenInteractionType-B7wjIgOy.js";import"./useValueChanged-BT2uoDCM.js";import"./inertValue-CgeSZgmF.js";import"./useTriggerSwitchTransition-lWDHRYN0.js";import"./useAnchoredPopupScrollLock-BB6HQXH_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DvCpgLsn.js";import"./PreviewCardPopup-CsrzCPI2.js";import"./use-group-length-wGsaeLiF.js";import"./circle-question-mark-f6ztTQMJ.js";import"./triangle-alert-C3t7-jPt.js";import"./input-tQkvHgqM.js";import"./field-presentation-CEG-EXjd.js";/* empty css                    */import"./textarea-autosize-B0MLzYq5.js";import"./textarea-autosize-BD2gMTYz.js";import"./form-context-CISWKBqW.js";import"./button-C-6csnwt.js";import"./index-B8k91cqS.js";import"./Indicator-B27i-g5H.js";import"./Button-3RtCF4GW.js";import"./loader-circle-Oj-lvnsK.js";import"./useReportStepDraft-Du4iY4Uc.js";import"./useTranslation-CZ4MdD_0.js";import"./x-DwR_BooL.js";import"./check-B_-i9-mN.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
