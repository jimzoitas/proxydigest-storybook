import{i as o}from"./iframe-CcA-K3iZ.js";import{H as b}from"./store-J3rwhqfe.js";import{P as v}from"./ProcessStepEditForm-Dhu-c9do.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CSOcLzme.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Dmy2pkno.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C1e9MdeA.js";import"./createLucideIcon-BhiiPzRF.js";import"./scale-BS5_RmHo.js";import"./flask-conical-D_-RDK-g.js";import"./square-pen-DWpVcWMx.js";import"./index-D6f-rwQY.js";import"./index-DuT9heG7.js";import"./index-DwlgoKe7.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BPUeVgRu.js";import"./form-provider-BxnUehjW.js";import"./numeric-defaults-C4vUe1JI.js";import"./form-CryCjZ37.js";import"./slot--cL8lele.js";import"./useRender-C4XCv22d.js";import"./useRenderElement-C62I_SIs.js";import"./index.esm-D13faSJZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-7PsXEoUO.js";import"./tooltip-core-1md5kn7f.js";import"./tooltip-CANW_gsY.js";/* empty css                 */import"./overlay-anchored-DzeqiAoM.js";import"./TooltipProvider-BgCic9LL.js";import"./ReactStore-DPG_AU6i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-4_3bomI6.js";import"./useIsoLayoutEffect-CF10qZhV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ABNbIhGU.js";import"./with-selector-DFQIZxBE.js";import"./FloatingRootStore-BmviFWkV.js";import"./useOpenChangeComplete-Cp-mhT9A.js";import"./useAnimationFrame-kSzZBx6D.js";import"./useOnMount-BGZOLqa5.js";import"./useTimeout-BlCfipDM.js";import"./useTransitionStatus-C0--u-VL.js";import"./store-BLMwkBbw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DMQ7HHg1.js";import"./useBaseUiId-CFXOoR-P.js";import"./safePolygon-_fIl-01B.js";import"./useFocus-DUrt_qF8.js";import"./usePopupHandleStore-CgeD_fzA.js";import"./FloatingPortalLite-yMqxjbTP.js";import"./usePositioner-occ3hYkP.js";import"./DirectionContext-DTgzKQjn.js";import"./as-child-button-BHiZPlE7.js";import"./overlay-events-CaVJKoKN.js";/* empty css                            */import"./PopoverPopup-Dy31pMay.js";import"./useButton-DgcuMSl5.js";import"./useTriggerFocusGuards-X6mLSGWk.js";import"./useOpenInteractionType-kywdlNVF.js";import"./useValueChanged-CKhFOs2Z.js";import"./inertValue-pHSPJViV.js";import"./useTriggerSwitchTransition-TcVolJxy.js";import"./useAnchoredPopupScrollLock-D1S9zRQS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-9kkviijy.js";import"./PreviewCardPopup-BaYoLMTk.js";import"./use-group-length-T9jMpd8o.js";import"./circle-question-mark-BA0-GfPN.js";import"./triangle-alert-BiPkCEQZ.js";import"./input-C5eebArg.js";import"./field-presentation-D8hiVB5i.js";/* empty css                    */import"./textarea-autosize-CGkG8PVg.js";import"./textarea-autosize-CFhusJs8.js";import"./form-context-B58YZJUU.js";import"./button-BDAQgPrv.js";import"./index-B8k91cqS.js";import"./Indicator--AiH2l5Y.js";import"./Button-DS6TAN8I.js";import"./loader-circle-BtjL0jSM.js";import"./useReportStepDraft-Bi2_oixO.js";import"./useTranslation-Bfgl6sze.js";import"./x-ClnEvTxC.js";import"./check-BjpkNzvj.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
