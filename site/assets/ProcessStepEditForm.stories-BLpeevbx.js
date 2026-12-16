import{i as o}from"./iframe-IrDTGiWi.js";import{H as b}from"./store-DbUqkjWf.js";import{P as v}from"./ProcessStepEditForm-CllEcqzK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CxnY_FLH.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CI5Z6yCw.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CaG2BVhf.js";import"./createLucideIcon-CDeiKUBa.js";import"./scale-BkwUgPOi.js";import"./flask-conical-Cs8Q-OOm.js";import"./square-pen-DqZby07X.js";import"./index-D3XRwXPw.js";import"./index-CS9r_v_1.js";import"./index-D6et2Ewu.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Bt53yS9g.js";import"./form-provider-CNhHYHE7.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-KzHivpan.js";import"./slot-DVk4Api8.js";import"./useRender-DPN7cyCy.js";import"./useRenderElement-CPCQbTbF.js";import"./index.esm-C4Qq1WAl.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BZh_p5VS.js";import"./tooltip-core-DtWf3m4B.js";import"./tooltip-BdaN2Jru.js";/* empty css                 */import"./overlay-anchored-BG0hUrp3.js";import"./TooltipProvider-BUjVtlIx.js";import"./ReactStore-DYGbkr1B.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-bZI5Q683.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DK07hTNQ.js";import"./with-selector-BAjighfD.js";import"./FloatingRootStore-BBL8cxwe.js";import"./useOpenChangeComplete-Bh1BeCL1.js";import"./useAnimationFrame-DMVsKf-k.js";import"./useOnMount-Dflp9aT-.js";import"./useTimeout-BgI6cLjt.js";import"./useTransitionStatus-BW4SZMFc.js";import"./store-C1iqk8lW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CX8Ga49Y.js";import"./useBaseUiId-BFHsJs3M.js";import"./safePolygon-znpFOq1d.js";import"./useFocus-ChT9OXDI.js";import"./usePopupHandleStore-DnbHAuSM.js";import"./FloatingPortalLite-BJiu6RnC.js";import"./usePositioner-DywVRy8_.js";import"./DirectionContext-C60_knaI.js";import"./as-child-button-AMzLCYgW.js";import"./overlay-events-CQ7q02wP.js";/* empty css                            */import"./PopoverPopup-DDFBVt3y.js";import"./useButton-CXhKe4zg.js";import"./useTriggerFocusGuards-DyiL0Llu.js";import"./useOpenInteractionType-BM37SVmV.js";import"./useValueChanged-BOG0-026.js";import"./inertValue-BEwELs3w.js";import"./useTriggerSwitchTransition-D2dtmrI1.js";import"./useAnchoredPopupScrollLock-DNqjXG5z.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C5NyGTv8.js";import"./PreviewCardPopup-924Jksgt.js";import"./use-group-length-TqeqneAS.js";import"./circle-question-mark-CUfvRNzx.js";import"./triangle-alert-DieXMaYF.js";import"./input-DynixNLL.js";import"./field-presentation-hbujTT78.js";/* empty css                    */import"./textarea-autosize-DBHObBhy.js";import"./textarea-autosize-BEQRZ_7j.js";import"./form-context-vfp11gXs.js";import"./button-CHudvXcI.js";import"./index-B8k91cqS.js";import"./Indicator-BF4n60DR.js";import"./Button-BWLdQl3K.js";import"./loader-circle-B-5C-GSg.js";import"./useReportStepDraft-BWGGOCz9.js";import"./useTranslation-BgA_nCQG.js";import"./x-DSRiWklO.js";import"./check-Dk8m_sYN.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
