import{i as o}from"./iframe-BuBpzDvS.js";import{G as b}from"./store-lzClgZrl.js";import{P as v}from"./ProcessStepEditForm-BS8pj-CZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DyLqZDdx.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-H3yFCdBU.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DZfF2Q6b.js";import"./createLucideIcon-BZ7_jfIq.js";import"./scale-BXZ3W8xn.js";import"./flask-conical-sjqkCDwB.js";import"./square-pen-Be6_XkUH.js";import"./index-DuA7I6f6.js";import"./index-D0K21GVz.js";import"./index-CTfe6G0m.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Dt03Wev-.js";import"./form-provider-DdokY1mI.js";import"./numeric-defaults-sbxQajHi.js";import"./form-BBZKrkrc.js";import"./slot-DSTO960Y.js";import"./useRender-Q6eYJPtB.js";import"./useRenderElement-C2WvAVnQ.js";import"./index.esm-BaJyyA1I.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DBqwjBQ9.js";import"./tooltip-core-e2Kr1WGn.js";import"./tooltip-BvzMNTW_.js";/* empty css                 */import"./overlay-anchored-Cc5PLj-n.js";import"./TooltipProvider-BSI4x0Q3.js";import"./ReactStore-N_lIcZ-s.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D_7mQDEo.js";import"./useIsoLayoutEffect-DXPn9dMp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Chd-2thY.js";import"./with-selector-BR3WmcgA.js";import"./FloatingRootStore-C9FBYVkv.js";import"./useOpenChangeComplete-FDHkp7QX.js";import"./useAnimationFrame-LQxPm92K.js";import"./useOnMount-DKZVvW9H.js";import"./useTimeout-AcloYaQt.js";import"./useTransitionStatus-KCRSJOyL.js";import"./store-DVP3lozj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D_JVqE7y.js";import"./useBaseUiId-Dimhuu4E.js";import"./safePolygon-n2u5Js8_.js";import"./useFocus-CFEu7HIJ.js";import"./usePopupHandleStore-C4Kdi5-w.js";import"./FloatingPortalLite-DPinHuTs.js";import"./usePositioner-CM3p_3WY.js";import"./DirectionContext-DU6JF2QK.js";import"./as-child-button-DddG5qq9.js";import"./overlay-events-DTFhvKZO.js";/* empty css                            */import"./PopoverPopup-CApspqaZ.js";import"./useButton-u-_sfZP0.js";import"./useTriggerFocusGuards-CHNcGK8P.js";import"./useOpenInteractionType-Ca1nZG78.js";import"./useValueChanged-BbuOe7Cs.js";import"./inertValue-BC3MRRHz.js";import"./useTriggerSwitchTransition-Dp4upla0.js";import"./useAnchoredPopupScrollLock-CRvlrWsS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DPERS-JZ.js";import"./PreviewCardPopup-CV2Dt-Cf.js";import"./use-group-length-Bd_xxf5e.js";import"./circle-question-mark-8s0csEHc.js";import"./triangle-alert-DrfoeJAU.js";import"./input-BIgpmRyZ.js";import"./field-presentation-B3rbkxAm.js";/* empty css                    */import"./textarea-autosize-Bl_3jfaW.js";import"./textarea-autosize-CTEUJhFM.js";import"./form-context-DFoxumwK.js";import"./button-CI88TuM7.js";import"./index-B8k91cqS.js";import"./Indicator-CVqaJulB.js";import"./Button-C4yS4Pq8.js";import"./loader-circle-BHOYx7n-.js";import"./useReportStepDraft-GZxx18Hp.js";import"./useTranslation-SsWX9DAo.js";import"./x-Dli3MN0U.js";import"./check-DWRWTvaz.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
