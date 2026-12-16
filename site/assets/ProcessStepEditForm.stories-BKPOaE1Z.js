import{i as o}from"./iframe-BYpAoB9D.js";import{H as b}from"./store-Bhfvnswj.js";import{P as v}from"./ProcessStepEditForm-DWYUfqkT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-C37Ahw5A.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BJ12adQ0.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CH9Kg3zV.js";import"./createLucideIcon-CMvDxk2H.js";import"./scale-D1O0Q91I.js";import"./flask-conical-Gd3yb2Sl.js";import"./square-pen-Bsbo1Gy1.js";import"./index-CXU5ZYmm.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Cay70mXN.js";import"./form-provider-DhDfxsZp.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-uerVP9je.js";import"./slot-xtass3z_.js";import"./useRender-Dd6tTl_H.js";import"./useRenderElement-GpeqIV8F.js";import"./index.esm-CU5Rljlj.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-D0KGOM7A.js";import"./tooltip-core-DsRGBxaX.js";import"./tooltip-qg-oJqFL.js";/* empty css                 */import"./overlay-anchored-DrdENzYl.js";import"./TooltipProvider-D24wITvS.js";import"./ReactStore-mhlZQ2k5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bh8lrvnU.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BrWcsBHw.js";import"./with-selector-DDN2ZIsQ.js";import"./FloatingRootStore-B9jB5erW.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./useAnimationFrame-DNqlo5CN.js";import"./useOnMount-D-0M1rid.js";import"./useTimeout-BPuS_Jw8.js";import"./useTransitionStatus-DDpov-BE.js";import"./store-BNlEwhbk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DIUZOM9e.js";import"./useBaseUiId-BGvFe0E5.js";import"./safePolygon-De41rPVJ.js";import"./useFocus-CiAX7x6t.js";import"./usePopupHandleStore-DvPPeho2.js";import"./FloatingPortalLite-Dgffz7TE.js";import"./usePositioner-BWLEuXhN.js";import"./DirectionContext-Bt79W3cO.js";import"./as-child-button-Dk8pkd2q.js";import"./overlay-events-CvKlJ7Ym.js";/* empty css                            */import"./PopoverPopup-CaTpeImv.js";import"./useButton-CHKdSRLE.js";import"./useTriggerFocusGuards-CUPmmxSq.js";import"./useOpenInteractionType-CC_KUCIM.js";import"./useValueChanged-BiZbaImI.js";import"./inertValue-BaW1TAh7.js";import"./useTriggerSwitchTransition-CUk6wegO.js";import"./useAnchoredPopupScrollLock-DRYgCJiO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-LhSaLax2.js";import"./PreviewCardPopup-DxFQ_5QA.js";import"./use-group-length--0HPIOMn.js";import"./circle-question-mark-RZpOHVge.js";import"./triangle-alert-nJF4V81k.js";import"./input-DkM9UdQJ.js";import"./field-presentation-CHw41Xsx.js";/* empty css                    */import"./textarea-autosize-C7z_CD1H.js";import"./textarea-autosize-CvgJgmwV.js";import"./form-context-Ck57Bvzn.js";import"./button-DvWhLTwo.js";import"./index-B8k91cqS.js";import"./Indicator-BG2AWeiQ.js";import"./Button-DcBo1mpd.js";import"./loader-circle-BQdQ5Qnc.js";import"./useReportStepDraft-CNNJNiJd.js";import"./useTranslation-LPpS4SLI.js";import"./x-oyyJF-lw.js";import"./check-2j4T2NeR.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
