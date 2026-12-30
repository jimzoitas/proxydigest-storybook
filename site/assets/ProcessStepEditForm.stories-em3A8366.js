import{i as o}from"./iframe-B69oMrzx.js";import{G as b}from"./store-CiSMnPpQ.js";import{P as v}from"./ProcessStepEditForm-C-jPmT6q.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-Cw8ofPb5.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Bcw5PyaR.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bexmh7DA.js";import"./createLucideIcon-Bff3bk32.js";import"./scale-BqEiu1wo.js";import"./flask-conical-CWMWZpkI.js";import"./square-pen-BFOkZ76Y.js";import"./index-DP05Pi3M.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-q2ehDbFm.js";import"./form-provider-DAfU3MZo.js";import"./numeric-defaults-Da8AK_45.js";import"./form-LHAd8LLa.js";import"./slot-DgyURsWo.js";import"./useRender-Qc0Dfvpw.js";import"./useRenderElement-uvKygCrS.js";import"./index.esm-C7uyzvpX.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-NKD4fgmL.js";import"./tooltip-core-2tElDPPR.js";import"./tooltip-CxdpJb3C.js";/* empty css                 */import"./overlay-anchored-CJAlW3VO.js";import"./TooltipProvider-Bx6lSdQg.js";import"./ReactStore-A4ypEhQa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B_hpkUhN.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-w8fUjcte.js";import"./with-selector-BPxRF2t4.js";import"./FloatingRootStore-DXyprZmF.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./useAnimationFrame-Co37yyfz.js";import"./useOnMount-BWVFDxbU.js";import"./useTimeout-B20nLTnV.js";import"./useTransitionStatus-D1q0CDS-.js";import"./store-DrVHfd9m.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-riDCYBAW.js";import"./useBaseUiId-Bo7VP1IA.js";import"./safePolygon-Btba_pLt.js";import"./useFocus-B_bJ5HqB.js";import"./usePopupHandleStore-ByYxxVIc.js";import"./FloatingPortalLite-DOF1UVy0.js";import"./usePositioner-C0vLmpO8.js";import"./DirectionContext-BjzoifhI.js";import"./as-child-button-BmgPW-mM.js";import"./overlay-events-DTKLzTV-.js";/* empty css                            */import"./PopoverPopup-CzZx-7ld.js";import"./useButton-08JcNsG2.js";import"./useTriggerFocusGuards-BhLJjPbb.js";import"./useOpenInteractionType-BhLFdyP-.js";import"./useValueChanged-CLMU9x5I.js";import"./inertValue-C0eGclUW.js";import"./useTriggerSwitchTransition-tLorG-vq.js";import"./useAnchoredPopupScrollLock-BsXchED2.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CvYvSEgM.js";import"./PreviewCardPopup-GIJ8J4b6.js";import"./use-group-length-BuoQpfZu.js";import"./circle-question-mark-jxk7ZZbj.js";import"./triangle-alert-uGL7-HAL.js";import"./input-d3YdRRJU.js";import"./field-presentation-XYtQNy54.js";/* empty css                    */import"./textarea-autosize-C-NTufCW.js";import"./textarea-autosize-a08txFE-.js";import"./form-context-Chj9aelr.js";import"./button-Cb6gaVmX.js";import"./index-B8k91cqS.js";import"./Indicator-Di03uPg_.js";import"./Button-BZqgqhiP.js";import"./loader-circle-BQjRs12D.js";import"./useReportStepDraft-BSZC-V3p.js";import"./useTranslation-D9wtnHAe.js";import"./x-Dxv7nZqv.js";import"./check-CceFVmvx.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
