import{i as o}from"./iframe-CZds3Nmi.js";import{F as b}from"./store-CJmy_STf.js";import{P as v}from"./ProcessStepEditForm-DWXHyICd.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-C-IhIN10.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DuiHVGK6.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C1_0Gt65.js";import"./createLucideIcon-CVhTqvCJ.js";import"./scale-CMzQWCg8.js";import"./flask-conical-S1_eDI_8.js";import"./square-pen-Daw--XKV.js";import"./index-CxKdXI6d.js";import"./index-Yx03HwZS.js";import"./index-7gctNrpS.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-C2UFT87I.js";import"./form-provider-CmaDQk3A.js";import"./numeric-defaults-CEb0hA8-.js";import"./form-CaYt4m0Y.js";import"./slot-CVsUtpYh.js";import"./useRender-DtLzkPl8.js";import"./useRenderElement-Jiz1Mf5I.js";import"./index.esm-DTL4EB7G.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BEECaiZT.js";import"./tooltip-core-B7yTIu-X.js";import"./tooltip-C7fpq0Ob.js";/* empty css                 */import"./overlay-anchored-JvoeBjdK.js";import"./TooltipProvider-B-pXZmnD.js";import"./ReactStore-BVywXH8U.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BFZUuxTB.js";import"./useIsoLayoutEffect-BhTIgTBg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BbsqaKwS.js";import"./with-selector-DTTVwsTJ.js";import"./FloatingRootStore-Coc4uIp-.js";import"./useOpenChangeComplete-mJ9JcUhe.js";import"./useAnimationFrame-C_qjIHVs.js";import"./useOnMount-CbgvP3Rv.js";import"./useTimeout-CLF3jNTG.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQz3z_De.js";import"./store-icwAWSKJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DzSGV2oH.js";import"./useBaseUiId-ZC-g1mXn.js";import"./safePolygon-Bi-XJJUp.js";import"./useFocus-Dg05HE8u.js";import"./usePopupHandleStore-CLtmOETF.js";import"./FloatingPortalLite-Z4J61CRh.js";import"./usePositioner-DnyrscyJ.js";import"./DirectionContext-DQuLeaxx.js";import"./as-child-button-j1dxN0Ln.js";import"./overlay-events-BIJsuPrO.js";/* empty css                            */import"./PopoverPopup-DDsKR7_a.js";import"./useButton-y_CIMUVP.js";import"./useTriggerFocusGuards-CuSGCOr2.js";import"./useOpenInteractionType-2BepROVC.js";import"./useValueChanged-Bvi2gPdp.js";import"./inertValue-BHuO2a7w.js";import"./useTriggerSwitchTransition-CDIF7Z9J.js";import"./useAnchoredPopupScrollLock-B3AXuoSD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C761ChHx.js";import"./PreviewCardPopup-BLBJLh7b.js";import"./use-group-length-ClqFqFmJ.js";import"./circle-question-mark-ssPdyKYH.js";import"./triangle-alert-6Fpa_46C.js";import"./input-DXJawMdb.js";import"./field-presentation-CAs9JLuu.js";/* empty css                    */import"./textarea-autosize-Ck4P7ILz.js";import"./textarea-autosize-BnQ1gkwB.js";import"./form-context-nN7n0hkf.js";import"./button-k9-8CQTq.js";import"./index-B8k91cqS.js";import"./Indicator-Cgcch5ss.js";import"./Button-nVJadSL1.js";import"./loader-circle-3pCKUEvs.js";import"./useReportStepDraft-Ba3a2Xfd.js";import"./useTranslation-nIrfXbQD.js";import"./x-DUdrxZxA.js";import"./check-rb3aQ8fh.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
