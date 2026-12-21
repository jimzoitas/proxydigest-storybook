import{i as o}from"./iframe-b08CL0Tt.js";import{H as b}from"./store-1S-8Zyke.js";import{P as v}from"./ProcessStepEditForm-DXsUyw3D.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BPbk0icK.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DaHo73SK.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Dho23k3u.js";import"./createLucideIcon-CRXxcETd.js";import"./scale-D1WTxFma.js";import"./flask-conical-Cb8eKVXT.js";import"./square-pen-CQfGDIzU.js";import"./index-CugMSPsp.js";import"./index-xFlEEnvo.js";import"./index-DDkUOEBV.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Cgupveg9.js";import"./form-provider-CY8ttm7U.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-BxkF3mP8.js";import"./slot-Dz47iB6Z.js";import"./useRender-Bba1x8Px.js";import"./useRenderElement-CubbNJPl.js";import"./index.esm-cBRa58Zs.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BxUUjDOK.js";import"./tooltip-core-iQoi4Kj8.js";import"./tooltip--tQUco0Q.js";/* empty css                 */import"./overlay-anchored-DltCUVKu.js";import"./TooltipProvider-C5owzEVS.js";import"./ReactStore-CFC6iAqh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CNIlUmXg.js";import"./useIsoLayoutEffect-DnspmUN2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B5KWJkgy.js";import"./with-selector-DVAayoxm.js";import"./FloatingRootStore-DHpdOtOy.js";import"./useOpenChangeComplete-BUgiBNZC.js";import"./useAnimationFrame-DkFTi-vM.js";import"./useOnMount-CK6-hL3C.js";import"./useTimeout-DyLDEu1r.js";import"./useTransitionStatus-GWom9fdl.js";import"./store-BqKduGCp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BmSOVqeu.js";import"./useBaseUiId-DFMyleJt.js";import"./safePolygon-D0HdmRv0.js";import"./useFocus-DLJIbrrN.js";import"./usePopupHandleStore-PPoEdzwl.js";import"./FloatingPortalLite-CIrSM_Il.js";import"./usePositioner-BQSA4_zf.js";import"./DirectionContext-CJ-T_buv.js";import"./as-child-button-CJixzbsr.js";import"./overlay-events-COfmTlWz.js";/* empty css                            */import"./PopoverPopup-BBv_6l-2.js";import"./useButton-ZH7B4UaM.js";import"./useTriggerFocusGuards-DQ3My66s.js";import"./useOpenInteractionType-CIDeTdCb.js";import"./useValueChanged-vvbgxW4N.js";import"./inertValue-CUhGmloA.js";import"./useTriggerSwitchTransition-KOwNEcSM.js";import"./useAnchoredPopupScrollLock-DLOjYKtP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CaRs4hK1.js";import"./PreviewCardPopup-DS82xFwQ.js";import"./use-group-length-DTcGdos3.js";import"./circle-question-mark-CxMQh4OH.js";import"./triangle-alert-DEMNjToO.js";import"./input-CqjYHtsO.js";import"./field-presentation-Cjzewa0k.js";/* empty css                    */import"./textarea-autosize-BoFkaL6S.js";import"./textarea-autosize-CDC7ZOMl.js";import"./form-context-BLyp-2Tl.js";import"./button-BZKVQJeR.js";import"./index-B8k91cqS.js";import"./Indicator-Bu1a5kv6.js";import"./Button-BQBVW9tJ.js";import"./loader-circle-oG-_W2UD.js";import"./useReportStepDraft-C3-nvFgW.js";import"./useTranslation-BGefY6_3.js";import"./x-D2n_Da5l.js";import"./check-CVe0sG8-.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
