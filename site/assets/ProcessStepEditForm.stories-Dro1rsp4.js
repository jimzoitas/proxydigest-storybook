import{i as o}from"./iframe-DLNFL_o8.js";import{F as b}from"./store-oUM-hspS.js";import{P as v}from"./ProcessStepEditForm-ZgaV8F1z.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DuBUz9Gk.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BHPUDnTo.js";import"./schemas-C5jySIcZ.js";import"./scale-BfX9ZIY3.js";import"./createLucideIcon-Hj_18kPi.js";import"./flask-conical-Uz1kyqFv.js";import"./square-pen-qzOwjlT0.js";import"./index-QkByH3iZ.js";import"./index-D2Kc0C8N.js";import"./index-DP-Dpp26.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-nMDt1nEk.js";import"./form-provider-BOyVHUqS.js";import"./numeric-defaults-BpAJhb5R.js";import"./form-mBDKfYwr.js";import"./slot-0I2QiHkm.js";import"./useRender-ClNN4CTJ.js";import"./useRenderElement-DQHwk9OL.js";import"./index.esm-D-Mnztm1.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-kgvx7AtM.js";import"./tooltip-core-Q2QzFWfc.js";import"./tooltip-DRGycZHM.js";/* empty css                 */import"./overlay-anchored-CujBXqY3.js";import"./TooltipProvider-BrxajKYE.js";import"./ReactStore-BaGh-yO_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dy-t-7AA.js";import"./useIsoLayoutEffect-DylZTG0L.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DIYuifnq.js";import"./with-selector-ChBtnuEC.js";import"./FloatingRootStore-BcdvgP0Z.js";import"./useOpenChangeComplete-DqlFH3FD.js";import"./useAnimationFrame-CYZe-dlQ.js";import"./useOnMount-CXxKKdZd.js";import"./useTimeout-ClTxbQpQ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BV5IGC-x.js";import"./store-h6NNQ3sq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Xl_eab5f.js";import"./useBaseUiId-Cseqhopy.js";import"./safePolygon-CeF4sa6r.js";import"./useFocus-BfGVM356.js";import"./usePopupHandleStore-BbQPrRJZ.js";import"./FloatingPortalLite-DPdffMOn.js";import"./usePositioner-e29y-Bip.js";import"./DirectionContext-CEWxU5kL.js";import"./as-child-button-DtCAb3dR.js";import"./overlay-events-CwZ6Erku.js";/* empty css                            */import"./PopoverPopup-C1wcPOks.js";import"./useButton-pbsDKlJO.js";import"./useTriggerFocusGuards-KXJ3HGzp.js";import"./useOpenInteractionType-CDnm5vUD.js";import"./useValueChanged-B-DKwdKg.js";import"./inertValue-DTwiBmmM.js";import"./useTriggerSwitchTransition-CEMvBmq0.js";import"./useAnchoredPopupScrollLock-C9MJ0N2c.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C6J0ilC1.js";import"./PreviewCardPopup-nsHqBFi5.js";import"./use-group-length-Ca0Rsj9E.js";import"./circle-question-mark-D_3SuZEY.js";import"./triangle-alert-YFZn75dn.js";import"./input-BDYpugkS.js";import"./field-presentation-B2AzdUUu.js";/* empty css                    */import"./textarea-autosize-CWZLiZzX.js";import"./textarea-autosize-D2kKT_y0.js";import"./form-context-DuNsGhTj.js";import"./button-Bk-Jk3T9.js";import"./index-B8k91cqS.js";import"./Indicator-5JH709Kl.js";import"./Button-Zfity1S6.js";import"./loader-circle-Be7EBphC.js";import"./useReportStepDraft-BtzgQuQ9.js";import"./useTranslation-ks8a9mu8.js";import"./x-C5zrM1Ep.js";import"./check-DbrPmKl1.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},re={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
