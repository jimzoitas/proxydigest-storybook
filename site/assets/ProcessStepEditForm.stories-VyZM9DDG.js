import{i as o}from"./iframe-yIhSlcuK.js";import{H as b}from"./store-NNiygonr.js";import{P as v}from"./ProcessStepEditForm-tzZ7JT0f.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BRPxOyej.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Wga9Xo3x.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-kxl4Y-Sx.js";import"./createLucideIcon-BSpqh-gR.js";import"./scale-Bb1FVp7b.js";import"./flask-conical-vFcbGs65.js";import"./square-pen-BU7KLPJk.js";import"./index-8KMTUz3I.js";import"./index-Y4p19Vab.js";import"./index-kToMZJJs.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DTUANeSc.js";import"./form-provider-BS5gSbwd.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-BiB77MHG.js";import"./slot-B_od66lB.js";import"./useRender-jEz2EVWM.js";import"./useRenderElement-CwkcOV9B.js";import"./index.esm-iRKk04Uf.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CdccygIx.js";import"./tooltip-core-B3wkfG4P.js";import"./tooltip-BxmPoGkg.js";/* empty css                 */import"./overlay-anchored-Cyr7ATZ-.js";import"./TooltipProvider-CAxVy5mJ.js";import"./ReactStore-CRwvXT9T.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DAprvRA2.js";import"./useIsoLayoutEffect-rHwyMDpf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlmNARWe.js";import"./with-selector-CXWnBSGX.js";import"./FloatingRootStore-BmDN3wso.js";import"./useOpenChangeComplete-CLJ5plyY.js";import"./useAnimationFrame-CEkCk-7y.js";import"./useOnMount-CvC6ii5B.js";import"./useTimeout-Cdiq6E_6.js";import"./useTransitionStatus-BVi0KJTv.js";import"./store-D1KvaNz_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Dkuvnyzj.js";import"./useBaseUiId-B2lTwNQi.js";import"./safePolygon-49aIUWdK.js";import"./useFocus-B2t-AtsC.js";import"./usePopupHandleStore-1nKDLnOk.js";import"./FloatingPortalLite-DOHmDiMn.js";import"./usePositioner-DgyNskIs.js";import"./DirectionContext-z7_rgODM.js";import"./as-child-button-D4bfVOtS.js";import"./overlay-events-B59uMAwH.js";/* empty css                            */import"./PopoverPopup-BzL3wNM2.js";import"./useButton-Ck2ohobw.js";import"./useTriggerFocusGuards-DGNR-lPn.js";import"./useOpenInteractionType-V-VQBu4L.js";import"./useValueChanged-Cmz4QnJD.js";import"./inertValue-B_30nRaM.js";import"./useTriggerSwitchTransition-DnDLiSlN.js";import"./useAnchoredPopupScrollLock-CcpCJg3_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CnruQnP1.js";import"./PreviewCardPopup-zDH9ezUn.js";import"./use-group-length-Bg9NDwB0.js";import"./circle-question-mark-CUW4e7P2.js";import"./triangle-alert-xovF8zPL.js";import"./input-DI33ubqr.js";import"./field-presentation-CHmAN6Rm.js";/* empty css                    */import"./textarea-autosize-BVAQTrsz.js";import"./textarea-autosize-L4wrQwh3.js";import"./form-context-4Drl9dhv.js";import"./button-yepMtiBO.js";import"./index-B8k91cqS.js";import"./Indicator-CGWRX1cB.js";import"./Button-CZl-10NI.js";import"./loader-circle-BWutFZaI.js";import"./useReportStepDraft-LxIFplFy.js";import"./useTranslation-CNwMbm_e.js";import"./x-DVtovZRF.js";import"./check-Cgw-vWVs.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
