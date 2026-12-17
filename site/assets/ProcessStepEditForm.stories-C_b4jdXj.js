import{i as o}from"./iframe-BcOYpcWY.js";import{H as b}from"./store-vZ-KIUhd.js";import{P as v}from"./ProcessStepEditForm-C_nEGtfa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-PBMLTm0b.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-B-p3cpCu.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Zjv-1Q0k.js";import"./createLucideIcon-oqhuIa7W.js";import"./scale-DTf8pPQ3.js";import"./flask-conical-D-Q6PZ6e.js";import"./square-pen-ChHDbWn8.js";import"./index--vjpBGjd.js";import"./index-BwTSj64y.js";import"./index-BWR1lI4J.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CtNxtYUt.js";import"./form-provider-BvRdKMgo.js";import"./numeric-defaults-C4vUe1JI.js";import"./form-DVPLvh2O.js";import"./slot-BAbJCgMN.js";import"./useRender-B_pNanPG.js";import"./useRenderElement-DyMwniRW.js";import"./index.esm-BCi614BR.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-tbDANPbi.js";import"./tooltip-core-DlldDI8G.js";import"./tooltip-NDuPnaDe.js";/* empty css                 */import"./overlay-anchored-C_3KL4WT.js";import"./TooltipProvider-C9aMKk2c.js";import"./ReactStore-Csl9-1MM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dvg5ymzG.js";import"./useIsoLayoutEffect-BZQ-c3vJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bnar46uV.js";import"./with-selector-BZvk9BQk.js";import"./FloatingRootStore-Dd55KYar.js";import"./useOpenChangeComplete-CGuSsvzL.js";import"./useAnimationFrame-2IxUcZnP.js";import"./useOnMount-DkTDPH5D.js";import"./useTimeout-8I7vJMK6.js";import"./useTransitionStatus-BWwT8Lu0.js";import"./store-CUQHF11P.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CP3rzHTb.js";import"./useBaseUiId-DGXb0Vn4.js";import"./safePolygon-ChhNc8au.js";import"./useFocus-BPCOkfeE.js";import"./usePopupHandleStore-B9fPA1iS.js";import"./FloatingPortalLite-Bn3bjLaF.js";import"./usePositioner-CabYmxpa.js";import"./DirectionContext-DZu-9df0.js";import"./as-child-button-BwoufSKi.js";import"./overlay-events-C1DNGaNS.js";/* empty css                            */import"./PopoverPopup-BcZbu5_e.js";import"./useButton-3Uf1TgzP.js";import"./useTriggerFocusGuards-BxoGgs-p.js";import"./useOpenInteractionType-CB0BylrP.js";import"./useValueChanged-EyebiAzX.js";import"./inertValue-CkLEgfZU.js";import"./useTriggerSwitchTransition-Dwo1C9-W.js";import"./useAnchoredPopupScrollLock-BNk1e07L.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CPqUn6qk.js";import"./PreviewCardPopup-QQ4ed6ak.js";import"./use-group-length-CtuMnqDx.js";import"./circle-question-mark-CS_c4SWR.js";import"./triangle-alert-NRaUNg3e.js";import"./input-e7XziSGW.js";import"./field-presentation-BisUi46R.js";/* empty css                    */import"./textarea-autosize-e2GWlp2q.js";import"./textarea-autosize-CTtU_K3s.js";import"./form-context-Bvy71ZgP.js";import"./button-BBdrJh9v.js";import"./index-B8k91cqS.js";import"./Indicator-BG0It8X8.js";import"./Button-DGZVPaVi.js";import"./loader-circle-BfifObJd.js";import"./useReportStepDraft-CPTXWvQC.js";import"./useTranslation-CGgwn7Px.js";import"./x-Cvz84nDN.js";import"./check-tLvhnelE.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
