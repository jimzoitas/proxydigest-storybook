import{i as o}from"./iframe-DSBlVsdd.js";import{F as b}from"./store-BnMINMT2.js";import{P as v}from"./ProcessStepEditForm-BuGTTjhJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CSDQM20m.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DRPo4CQ1.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-soseu_jL.js";import"./createLucideIcon-3LlaHaDx.js";import"./scale-DNFrH1iM.js";import"./flask-conical-C6IC2WLb.js";import"./square-pen-BO-5PZar.js";import"./index-DZdablDp.js";import"./index-C9dlOU84.js";import"./index-CMJYfz5U.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DEzQ6Nzo.js";import"./form-provider-37dUKqAp.js";import"./numeric-defaults-RYMSUR0g.js";import"./form-C9ayo4Xz.js";import"./slot-CSoCbq4f.js";import"./useRender-C8VoL5ca.js";import"./useRenderElement-DaemTGC-.js";import"./index.esm-43SHMiQQ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-zUAsW-1v.js";import"./tooltip-core-CLBGFwLc.js";import"./tooltip-C-rfUFbd.js";/* empty css                 */import"./overlay-anchored-C_UY-1Hl.js";import"./TooltipProvider-DcTCq-rv.js";import"./ReactStore-VDJFEDQB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-PRaFrkBu.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-u83oS6O1.js";import"./with-selector-2q6xPoVw.js";import"./FloatingRootStore-R3R9gDoI.js";import"./useOpenChangeComplete-BlXnXrUA.js";import"./useAnimationFrame-DgPJ8S80.js";import"./useOnMount-DjVxe8j-.js";import"./useTimeout-EDNHkg4E.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-oMmTXyce.js";import"./store-BGKfuUqf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CiaYxANv.js";import"./useBaseUiId-BKOXeksE.js";import"./safePolygon-CV7GmAWG.js";import"./useFocus-D92HrWSp.js";import"./usePopupHandleStore-BZTuKvIe.js";import"./FloatingPortalLite-Dac1osWJ.js";import"./usePositioner-C2LXMNxA.js";import"./DirectionContext-FvMcCCQW.js";import"./as-child-button-DQwySOkT.js";import"./overlay-events-CK_NH17w.js";/* empty css                            */import"./PopoverPopup-3012KAaT.js";import"./useButton-bywwXgLg.js";import"./useTriggerFocusGuards-Tl0oAaDS.js";import"./useOpenInteractionType-Cei9atMq.js";import"./useValueChanged-C1bOaABk.js";import"./inertValue-CjnH6TKm.js";import"./useTriggerSwitchTransition-BkJfriRh.js";import"./useAnchoredPopupScrollLock-BEa0IJoy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BFnezDBT.js";import"./PreviewCardPopup-B4kLpX8y.js";import"./use-group-length-BTFJDgwE.js";import"./circle-question-mark-ClVdmYZ7.js";import"./triangle-alert-BeqB6hVw.js";import"./input-BDSMRukt.js";import"./field-presentation-CWT2tf3q.js";/* empty css                    */import"./textarea-autosize-DNswbNEz.js";import"./textarea-autosize-oAaVeADe.js";import"./form-context-BVliLPDM.js";import"./button-B0cWuG-O.js";import"./index-B8k91cqS.js";import"./Indicator-C330mIdP.js";import"./Button-DhKp58Qp.js";import"./loader-circle-Brl3NgQ3.js";import"./useReportStepDraft-DIKZryw9.js";import"./useTranslation-Bo-dQeTM.js";import"./x-Ch5lQj01.js";import"./check-DqbUCEgx.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
