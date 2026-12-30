import{i as o}from"./iframe-XxF9dt-U.js";import{G as b}from"./store-DxMsJ8OS.js";import{P as v}from"./ProcessStepEditForm-Dww8IFED.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-PIIN4VC8.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DUVPksAz.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-5p8kxPLd.js";import"./createLucideIcon-CJOPoxbb.js";import"./scale-Boxt5AFN.js";import"./flask-conical-DhdqRow-.js";import"./square-pen-CCFvu1zd.js";import"./index-CA-UZe9F.js";import"./index-DQFL-ofj.js";import"./index-i0oDW5Fb.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-KGc3O8Wj.js";import"./form-provider-COU7bTxy.js";import"./numeric-defaults-Da8AK_45.js";import"./form-D3CnYRg9.js";import"./slot-DKQtt2E_.js";import"./useRender-ICZryJYN.js";import"./useRenderElement-BpZaHMlo.js";import"./index.esm-CFuwkW88.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CdpZKfz_.js";import"./tooltip-core-CLk6S3kC.js";import"./tooltip-Cz69ZgL2.js";/* empty css                 */import"./overlay-anchored-BqfAEK1B.js";import"./TooltipProvider-B1lIUkjQ.js";import"./ReactStore-CCeoLRuS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DHLvyp9G.js";import"./useIsoLayoutEffect-C9hI8q6D.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cg7VvDri.js";import"./with-selector-BIhIWiBv.js";import"./FloatingRootStore-C2nwFtV8.js";import"./useOpenChangeComplete-Bntxk6g_.js";import"./useAnimationFrame-BXLZTBJy.js";import"./useOnMount-CNC2t8lt.js";import"./useTimeout-S7T4Hso9.js";import"./useTransitionStatus-DjaGd8wN.js";import"./store-CgkvZq98.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B4eak_Um.js";import"./useBaseUiId-e8JRI_Ie.js";import"./safePolygon-UlnLhuIe.js";import"./useFocus-5VJ3CM5K.js";import"./usePopupHandleStore-WGC7qMO_.js";import"./FloatingPortalLite-CQrLonvi.js";import"./usePositioner-Cuq9Ihmb.js";import"./DirectionContext-CZz6ZfO6.js";import"./as-child-button-CsZ6P6WT.js";import"./overlay-events-C_44Td5C.js";/* empty css                            */import"./PopoverPopup-BDHEaeuH.js";import"./useButton-eDY9yGZj.js";import"./useTriggerFocusGuards-DnljF4S0.js";import"./useOpenInteractionType-Cp0ay4zm.js";import"./useValueChanged-CyWjYTC8.js";import"./inertValue-DuLESTUs.js";import"./useTriggerSwitchTransition-D_ztf55-.js";import"./useAnchoredPopupScrollLock-DwLcaka1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DopDBvSZ.js";import"./PreviewCardPopup-wW91fo1C.js";import"./use-group-length-Cenc7U-o.js";import"./circle-question-mark-uY5nVaPV.js";import"./triangle-alert-BOByBHyi.js";import"./input-CGCIlIJS.js";import"./field-presentation-CHheANS8.js";/* empty css                    */import"./textarea-autosize-BY1h0fo2.js";import"./textarea-autosize-CawIbBTe.js";import"./form-context-DzZICo4O.js";import"./button-BIavwelv.js";import"./index-B8k91cqS.js";import"./Indicator-Vy9m_XVM.js";import"./Button-BE4aXHh3.js";import"./loader-circle-CGsCx9vp.js";import"./useReportStepDraft-DvGOVy3W.js";import"./useTranslation-DBzLyPgf.js";import"./x-BIlvRRgG.js";import"./check-DvMuDxo_.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
