import{i as o}from"./iframe-CCD7yW7m.js";import{G as b}from"./store-B7EalvY_.js";import{P as v}from"./ProcessStepEditForm-Bz--MD3r.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-Ow8pqbh4.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DEsDAQ5D.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CdcTFeW3.js";import"./createLucideIcon-o2Gsw-4W.js";import"./scale-D9HQriON.js";import"./flask-conical-C3QXWMoG.js";import"./square-pen-B89RK6MK.js";import"./index-zxZoqr9H.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DSuCuhHT.js";import"./form-provider-pl7VvUlH.js";import"./numeric-defaults-Da8AK_45.js";import"./form-DXlgqizE.js";import"./slot-1crwLoVa.js";import"./useRender-edJbQRi8.js";import"./useRenderElement-C6JOu2sW.js";import"./index.esm-C_xwkaj3.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DYJLhir3.js";import"./tooltip-core-CeY74TQA.js";import"./tooltip-Bj3X-PJ2.js";/* empty css                 */import"./overlay-anchored-CYdPgTjg.js";import"./TooltipProvider-Bvh9Iq_D.js";import"./ReactStore-DLRXfLhv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DLl43Bcy.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D5IFsZ75.js";import"./with-selector-EIRVA5Bb.js";import"./FloatingRootStore-D_zeIpzC.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./useOnMount-CESId2e0.js";import"./useTimeout-CaNRHT8j.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./store-DhkPVDBC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-wovJ5DUe.js";import"./useBaseUiId-CTilaqLr.js";import"./safePolygon-Clyw6i1p.js";import"./useFocus-jAIr8oeA.js";import"./usePopupHandleStore-jJCzXYO7.js";import"./FloatingPortalLite-equ8SKcL.js";import"./usePositioner-C24Z4m0P.js";import"./DirectionContext-CdhVRKwb.js";import"./as-child-button-CPgnlxA6.js";import"./overlay-events-keLBN2t4.js";/* empty css                            */import"./PopoverPopup-DIDw3M-k.js";import"./useButton-OgavLgYL.js";import"./useTriggerFocusGuards-Bo8-_koC.js";import"./useOpenInteractionType-7aXP3oEi.js";import"./useValueChanged-Derkazf3.js";import"./inertValue-B61LVso7.js";import"./useTriggerSwitchTransition-DM6C0QQo.js";import"./useAnchoredPopupScrollLock-05ZaWAHO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BwmsJEQW.js";import"./PreviewCardPopup-5XcLnhAw.js";import"./use-group-length-BLFH5KSC.js";import"./circle-question-mark-B5TcUegE.js";import"./triangle-alert-3XWl64e-.js";import"./input-C93sBGqg.js";import"./field-presentation-Ce0L8f-M.js";/* empty css                    */import"./textarea-autosize-COmOywGg.js";import"./textarea-autosize-W-sUy0ar.js";import"./form-context-D_8VKdLR.js";import"./button-B7qDe7oW.js";import"./index-B8k91cqS.js";import"./Indicator-C_u0sexD.js";import"./Button-FzORksrz.js";import"./loader-circle-BPw-S6sC.js";import"./useReportStepDraft-BR-wbnv2.js";import"./useTranslation-CIZ4uD_l.js";import"./x-CXFn8myU.js";import"./check-ICDU9aq8.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
