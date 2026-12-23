import{i as o}from"./iframe-Dp9CunYc.js";import{G as b}from"./store-CXY8CU99.js";import{P as v}from"./ProcessStepEditForm-BXqL2-Ma.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BRI2_7pP.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BRdjfmaJ.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-rhQAMT8G.js";import"./createLucideIcon-DU9i4hvi.js";import"./scale-DTBE8eDX.js";import"./flask-conical-BulIK_wI.js";import"./square-pen-b6lCiOQ9.js";import"./index-rxF4a84h.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DPkQCwCr.js";import"./form-provider-BNQjBJzU.js";import"./numeric-defaults-Da8AK_45.js";import"./form-CW9AvFe4.js";import"./slot-dh2Ej-eE.js";import"./useRender-Cukr7Sc1.js";import"./useRenderElement-BMQS2B-O.js";import"./index.esm-wh1uoL1b.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DwtABbrd.js";import"./tooltip-core-DhkR0ARO.js";import"./tooltip-BpZhuq_J.js";/* empty css                 */import"./overlay-anchored-UdNnidVc.js";import"./TooltipProvider-DSr-y5Sr.js";import"./ReactStore-BqCUYbdN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DBE8CJDB.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLbvVs2C.js";import"./with-selector-B96TrdsV.js";import"./FloatingRootStore-BCaye518.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./useAnimationFrame-BuJhLcAI.js";import"./useOnMount-CfUXkhXA.js";import"./useTimeout-CmSkCxUl.js";import"./useTransitionStatus-DqvTOJn5.js";import"./store-CdYxoY1W.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CGJqoy0V.js";import"./useBaseUiId-DVRZtKqT.js";import"./safePolygon-tihxrnEv.js";import"./useFocus-BA4Wv5H9.js";import"./usePopupHandleStore-C1_iQK-d.js";import"./FloatingPortalLite-DWEGh3O_.js";import"./usePositioner-gE9mUoWB.js";import"./DirectionContext-BwWkOPBU.js";import"./as-child-button-o6RGjE9m.js";import"./overlay-events-BkN6hwhP.js";/* empty css                            */import"./PopoverPopup-CdYhZ0yJ.js";import"./useButton-BaklwHI2.js";import"./useTriggerFocusGuards-mPxyUTgm.js";import"./useOpenInteractionType-4VeHqc5Z.js";import"./useValueChanged-Ue9AWlmU.js";import"./inertValue-DmSPlSIX.js";import"./useTriggerSwitchTransition-BSakd58q.js";import"./useAnchoredPopupScrollLock-CyA_i-iN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CLb7Wl5a.js";import"./PreviewCardPopup-LmueShCV.js";import"./use-group-length-DiOKlk78.js";import"./circle-question-mark--GuyY3n2.js";import"./triangle-alert-DNPBMCtw.js";import"./input-DQaDx8BO.js";import"./field-presentation-C0Ca9pez.js";/* empty css                    */import"./textarea-autosize-B_VpmcKe.js";import"./textarea-autosize-CoDVfT6F.js";import"./form-context-B3gMQ1u3.js";import"./button-B_CHwtR4.js";import"./index-B8k91cqS.js";import"./Indicator-CGiNXfE6.js";import"./Button-Bn8Tvfyn.js";import"./loader-circle-DHVtqhpk.js";import"./useReportStepDraft-BBB1Kh1n.js";import"./useTranslation-BwUfZA5U.js";import"./x-BEBi45P6.js";import"./check-DHNDAnMD.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
