import{i as o}from"./iframe-CC4xfohG.js";import{F as b}from"./store-oClJ6eQW.js";import{P as v}from"./ProcessStepEditForm-CtI9JTij.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-Db3WKfiE.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CgCucBkz.js";import"./schemas-C5jySIcZ.js";import"./scale-ERVD2vCZ.js";import"./createLucideIcon-CUqdYjQb.js";import"./flask-conical-CnjAWTLU.js";import"./square-pen-qpw8blg_.js";import"./index-CJGI9wRA.js";import"./index-C4lG6a2W.js";import"./index-uttTCJnH.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-DCfWP0lk.js";import"./form-provider-BccO8FMf.js";import"./numeric-defaults-CmUSL4q5.js";import"./form-CW695t__.js";import"./slot-DXOaRdON.js";import"./useRender-1KxjkAnE.js";import"./useRenderElement-BTdmyhq1.js";import"./index.esm-BA9hNu2_.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-ClaVKC8t.js";import"./tooltip-core-BfUp0N5a.js";import"./tooltip-CitJbpEs.js";/* empty css                 */import"./overlay-anchored-BGRJNjja.js";import"./TooltipProvider-DlVUhOlo.js";import"./ReactStore-DVqt8icx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bi7F3qgA.js";import"./useIsoLayoutEffect-9ajZI-5L.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-B9VHqPon.js";import"./with-selector-DyxRs6m3.js";import"./FloatingRootStore-CZAmufsi.js";import"./useOpenChangeComplete-BYymFVSQ.js";import"./useAnimationFrame-CjjaNLBO.js";import"./useOnMount-B9tgddWb.js";import"./useTimeout-DlfsRdaP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DttD-Ajk.js";import"./store-DsP28VA9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSn1UjNr.js";import"./useBaseUiId-DAqsHjBI.js";import"./safePolygon-Bnc0K67E.js";import"./useFocus-BXx8PWBV.js";import"./usePopupHandleStore-BdoqzKKB.js";import"./FloatingPortalLite-YQS5g8ig.js";import"./usePositioner-bVtniPRO.js";import"./DirectionContext-51BaePZU.js";import"./as-child-button-CRSb1gvM.js";import"./overlay-events-BHyEzgiZ.js";/* empty css                            */import"./PopoverPopup-JTTTBomT.js";import"./useButton-Dw8X9zKd.js";import"./useTriggerFocusGuards-BJF2DLUD.js";import"./useOpenInteractionType-D16Djopo.js";import"./useValueChanged-B8t_zLF8.js";import"./inertValue-Dt1uCQPP.js";import"./useTriggerSwitchTransition-C6NColXc.js";import"./useAnchoredPopupScrollLock-B9bQw3tA.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DcIy_tKr.js";import"./PreviewCardPopup-CnUsBHln.js";import"./use-group-length-8RtZHRrw.js";import"./circle-question-mark-uf28R8Yn.js";import"./triangle-alert-DM8B6hCf.js";import"./input-cETPmebi.js";import"./field-presentation-DRSmZcDK.js";/* empty css                    */import"./textarea-autosize-DoB-hLuH.js";import"./textarea-autosize-jH1zOCXQ.js";import"./form-context-DnTR6wb_.js";import"./button-BC_jZxHf.js";import"./index-B8k91cqS.js";import"./Indicator-DSb2X4Bo.js";import"./Button-CMmkNoZh.js";import"./loader-circle-CcnsheQS.js";import"./useReportStepDraft-ByWCtadO.js";import"./useTranslation-fcQqTp9y.js";import"./x-DeK8S5zS.js";import"./check-Ct2EMjRZ.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const ie=["Editable","Saving"];export{r as Editable,i as Saving,ie as __namedExportsOrder,re as default};
