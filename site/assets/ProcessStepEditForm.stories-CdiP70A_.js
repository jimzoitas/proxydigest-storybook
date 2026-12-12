import{i as o}from"./iframe-BPGouvLw.js";import{F as b}from"./store-B9tr1Aet.js";import{P as v}from"./ProcessStepEditForm-DksJPfhv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DTMMOk94.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CWxYYgvB.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CnYm86sb.js";import"./createLucideIcon-CHu2mqGg.js";import"./scale-H3ENi6gM.js";import"./flask-conical-D5pOo8VK.js";import"./square-pen-C4sIDtLV.js";import"./index-B6B9rowK.js";import"./index-BcRuAIKh.js";import"./index-auf59AFv.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-MPpRRaXu.js";import"./form-provider--Ckm9yh1.js";import"./numeric-defaults-RYMSUR0g.js";import"./form-Bw0j5EZh.js";import"./slot-BLBvDpcC.js";import"./useRender-u_enCu_s.js";import"./useRenderElement-BbhTPWob.js";import"./index.esm-BhXTy0Sv.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BTuSugLt.js";import"./tooltip-core-CWcYtaEc.js";import"./tooltip-C4tgX0iJ.js";/* empty css                 */import"./overlay-anchored-DH6YI3zU.js";import"./TooltipProvider-a_W4fjJQ.js";import"./ReactStore-BYxRumDQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DeNH6qh5.js";import"./useIsoLayoutEffect-Dx9FNnYd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-U4rjPJG0.js";import"./with-selector-DtaI40IU.js";import"./FloatingRootStore-CabiR0Hq.js";import"./useOpenChangeComplete-CTcHSCpk.js";import"./useAnimationFrame-BhPbIPxK.js";import"./useOnMount-CZ9jfaz0.js";import"./useTimeout-CNmWIG4t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DszJV1Uw.js";import"./store-C0vU-cPa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DLcJ6GLm.js";import"./useBaseUiId-BfYoEHC1.js";import"./safePolygon-cJhix0jm.js";import"./useFocus-r0Yl0f4W.js";import"./usePopupHandleStore-DBGs3dai.js";import"./FloatingPortalLite-6ztb8Jtx.js";import"./usePositioner-BcQAQZrL.js";import"./DirectionContext-Cg4h4JR4.js";import"./as-child-button-CWxBRgiG.js";import"./overlay-events-_xRz62wh.js";/* empty css                            */import"./PopoverPopup-CnarSsCq.js";import"./useButton-BcBEsQqy.js";import"./useTriggerFocusGuards-D2fzYlkx.js";import"./useOpenInteractionType-ZsVARkNu.js";import"./useValueChanged-I8Bpo_Wk.js";import"./inertValue-ByZ4NeJy.js";import"./useTriggerSwitchTransition-C0OIZJzN.js";import"./useAnchoredPopupScrollLock-Ct1fBuO-.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dhvwknrl.js";import"./PreviewCardPopup-BpENKyE2.js";import"./use-group-length-unjItbAq.js";import"./circle-question-mark-CCmmAndG.js";import"./triangle-alert-DexNeQm5.js";import"./input-Cgndpnpz.js";import"./field-presentation-kJZ05JS4.js";/* empty css                    */import"./textarea-autosize-BXeWmLgR.js";import"./textarea-autosize-B1H7IRml.js";import"./form-context-tTuXmO7Z.js";import"./button-BsVF9CRi.js";import"./index-B8k91cqS.js";import"./Indicator-xEeXSOjW.js";import"./Button-75kCqhTq.js";import"./loader-circle-CyMFB_H_.js";import"./useReportStepDraft-B30b96VX.js";import"./useTranslation-BoQzvRFO.js";import"./x-C6NTl93N.js";import"./check-DYQ-poKQ.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
