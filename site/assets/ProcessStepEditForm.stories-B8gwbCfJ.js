import{i as o}from"./iframe-473M46_c.js";import{G as b}from"./store-abgf1xOO.js";import{P as v}from"./ProcessStepEditForm-ouzJmfck.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-B3SIldsG.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-C-bZqQAj.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DErkKFC8.js";import"./createLucideIcon-BWvRca_2.js";import"./scale-B4WUL5k1.js";import"./flask-conical-vyqS1XOH.js";import"./square-pen-n0iPkTKF.js";import"./index-DdzFSEuX.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DdeHOSN7.js";import"./form-provider-B30t_y8J.js";import"./numeric-defaults-sbxQajHi.js";import"./form-Dhh5XqE1.js";import"./slot-sdR_fPxZ.js";import"./useRender-DC6iiNmO.js";import"./useRenderElement-D6w3pe3F.js";import"./index.esm-CI6_3b4p.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DsAvGy6b.js";import"./tooltip-core-BkSSraqq.js";import"./tooltip-CBV_m_Ti.js";/* empty css                 */import"./overlay-anchored-diHCBmGe.js";import"./TooltipProvider-HLccSbUK.js";import"./ReactStore-CNlkUu0G.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dn-mUsUm.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useOnMount-qTRCISn7.js";import"./useTimeout-D-xbTA-D.js";import"./useTransitionStatus-D7q-qPXt.js";import"./store-DKYcd1C5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BTqmrD4b.js";import"./useBaseUiId-CHsVR87L.js";import"./safePolygon-sKEdlSjv.js";import"./useFocus-Nv_Pu-Hw.js";import"./usePopupHandleStore-aLEM-kgI.js";import"./FloatingPortalLite-mwr5OuUb.js";import"./usePositioner-CGBDuagx.js";import"./DirectionContext-CHLIBynv.js";import"./as-child-button-DtG226Z0.js";import"./overlay-events-BfMKLhac.js";/* empty css                            */import"./PopoverPopup-B2JXyjGz.js";import"./useButton-C20_KlVT.js";import"./useTriggerFocusGuards-DsPZOKig.js";import"./useOpenInteractionType-Boz992ES.js";import"./useValueChanged-DupmZjRG.js";import"./inertValue-YXvUB7SR.js";import"./useTriggerSwitchTransition-Cpsv824o.js";import"./useAnchoredPopupScrollLock-V8ExjVhd.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BwiwQwam.js";import"./PreviewCardPopup-dVxybUcS.js";import"./use-group-length-BdBpmVoB.js";import"./circle-question-mark-DbpfF9Fe.js";import"./triangle-alert-DKy8UjbR.js";import"./input-C4TiHcHq.js";import"./field-presentation-CjCi-iyF.js";/* empty css                    */import"./textarea-autosize-CEI7011C.js";import"./textarea-autosize-B6ygwxCP.js";import"./form-context-VZ0PMTr5.js";import"./button-CGrNOuWK.js";import"./index-B8k91cqS.js";import"./Indicator-D6VB_unN.js";import"./Button-LNBmCyG6.js";import"./loader-circle-DBPStCm4.js";import"./useReportStepDraft-FC6LjrhS.js";import"./useTranslation-IGoLVzQm.js";import"./x-CA17qf83.js";import"./check-Dg74OEmH.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
