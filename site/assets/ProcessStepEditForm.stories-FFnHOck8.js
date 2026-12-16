import{i as o}from"./iframe-DjsGA563.js";import{H as b}from"./store-Bss2TvFT.js";import{P as v}from"./ProcessStepEditForm-Krj688he.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-D_HXoh6-.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BicV6NDr.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CWGTkbhX.js";import"./createLucideIcon-Z8D7NMCU.js";import"./scale-BfMHBdSa.js";import"./flask-conical-BHy-Gc_c.js";import"./square-pen-tCRNWjbz.js";import"./index-BoUPNj3t.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BKUS4bLR.js";import"./form-provider-BefI7SaV.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-XzD8buUY.js";import"./slot-CgQ1QYhL.js";import"./useRender-IyT20ebX.js";import"./useRenderElement-CdVmce1l.js";import"./index.esm-C7pNpWzR.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-2SWfJKAN.js";import"./tooltip-core-BCLxcG2S.js";import"./tooltip-BOyhINE1.js";/* empty css                 */import"./overlay-anchored-BJ_qJ_FL.js";import"./TooltipProvider-DEV1e4xh.js";import"./ReactStore-BxmY4qQb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-ClmrBGL2.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./useAnimationFrame-DvfagH1N.js";import"./useOnMount-C-5MPYQ6.js";import"./useTimeout-DK4S4qgE.js";import"./useTransitionStatus-VcGj0kkd.js";import"./store-CXPUS8cP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bf0fLaIa.js";import"./useBaseUiId-B-ujyHsJ.js";import"./safePolygon-CO9FMkzk.js";import"./useFocus-CL9ISaKA.js";import"./usePopupHandleStore-CwwDrsgO.js";import"./FloatingPortalLite-DC2eQ8Nh.js";import"./usePositioner-DIqv0QMo.js";import"./DirectionContext-BErQ_L8M.js";import"./as-child-button-DgXSSX0T.js";import"./overlay-events-kYF8kb6a.js";/* empty css                            */import"./PopoverPopup-8ZOyEIVn.js";import"./useButton-BT7KrKch.js";import"./useTriggerFocusGuards-BB2VtD9X.js";import"./useOpenInteractionType-CwwnsyXj.js";import"./useValueChanged-B2pNf4dw.js";import"./inertValue-BEtH0wmu.js";import"./useTriggerSwitchTransition-B10UHU9a.js";import"./useAnchoredPopupScrollLock-D8F1gX--.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CS941tyq.js";import"./PreviewCardPopup-Bjfc7nfC.js";import"./use-group-length-DxNZYR4i.js";import"./circle-question-mark-DMmjrCV0.js";import"./triangle-alert-D6-4fkST.js";import"./input-BEtNDqNd.js";import"./field-presentation-D6wmzHbA.js";/* empty css                    */import"./textarea-autosize-DU5hjH3N.js";import"./textarea-autosize-D7iwtLLc.js";import"./form-context-BDkrA55y.js";import"./button-LG155_yh.js";import"./index-B8k91cqS.js";import"./Indicator-CmrD4xPH.js";import"./Button-L2rSOt-M.js";import"./loader-circle-DHnbHyvS.js";import"./useReportStepDraft-BRqTl4w8.js";import"./useTranslation-Dc5vSiaZ.js";import"./x-DnkSB0wr.js";import"./check-ZxMu8DzH.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
