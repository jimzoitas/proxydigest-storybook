import{i as o}from"./iframe-C9cf-w0u.js";import{H as b}from"./store-CP3q9RYz.js";import{P as v}from"./ProcessStepEditForm-D5vZvzLn.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-COIBQ3rx.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-ehgglXn3.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Dt8Bv4w5.js";import"./createLucideIcon-DY0u1_Rk.js";import"./scale-D2MH5Aw5.js";import"./flask-conical-D8HNMdqS.js";import"./square-pen-D2vrEhuP.js";import"./index-D5uRsrrx.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Cg1fJ7Ud.js";import"./form-provider-Bglvgx_5.js";import"./numeric-defaults-C7jthEVo.js";import"./form-Ord5TG46.js";import"./slot-B_DAoVMs.js";import"./useRender-yNoMn6AN.js";import"./useRenderElement-Zvaqxior.js";import"./index.esm-Ds1fjYWr.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Bjl9pqgY.js";import"./tooltip-core-D7p3KwU-.js";import"./tooltip-ClS9f0rr.js";/* empty css                 */import"./overlay-anchored-DzqSlQdA.js";import"./TooltipProvider-BiZMVB8Z.js";import"./ReactStore-B-XB5TZ-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B9khEa39.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./useAnimationFrame-CfKrdLZm.js";import"./useOnMount-Doidugi8.js";import"./useTimeout-p4W3nE0m.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DqqbQNdN.js";import"./store-G_Cd1I7x.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BvJk970x.js";import"./useBaseUiId-CIt-yzM5.js";import"./safePolygon-CI9jh4Qo.js";import"./useFocus-BW8Ni4bL.js";import"./usePopupHandleStore-CHHfOHM0.js";import"./FloatingPortalLite-TarZojBY.js";import"./usePositioner-Cqq7RkNY.js";import"./DirectionContext-C322lPPs.js";import"./as-child-button-CYyweNof.js";import"./overlay-events-DcmF_br9.js";/* empty css                            */import"./PopoverPopup-InSSmeGe.js";import"./useButton-PoXV5sUx.js";import"./useTriggerFocusGuards-CR4KkgSs.js";import"./useOpenInteractionType-CuYylkTt.js";import"./useValueChanged-CNNkQZ8d.js";import"./inertValue-sY_AGGYa.js";import"./useTriggerSwitchTransition-OtcxEoIa.js";import"./useAnchoredPopupScrollLock-Cbp0URBG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-doA_nveq.js";import"./PreviewCardPopup-3vIVPo14.js";import"./use-group-length-Cxc-4BLF.js";import"./circle-question-mark-Dfc0XDej.js";import"./triangle-alert-BH8Qq5di.js";import"./input-D1W6DKze.js";import"./field-presentation-CeVxJ1Xz.js";/* empty css                    */import"./textarea-autosize-CBgMMt2A.js";import"./textarea-autosize-BR0tWBJp.js";import"./form-context-Bo2_8bgH.js";import"./button-CQ63KTFi.js";import"./index-B8k91cqS.js";import"./Indicator-CItzkBsO.js";import"./Button-CLdYgmad.js";import"./loader-circle-CRSTQx_I.js";import"./useReportStepDraft-DQygJSL1.js";import"./useTranslation-Ci4CigWo.js";import"./x-5zXHu5Rg.js";import"./check-ILXQMYyy.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
