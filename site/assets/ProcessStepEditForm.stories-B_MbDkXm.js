import{i as o}from"./iframe-CWT8Fsp-.js";import{G as b}from"./store-CdGUr0y7.js";import{P as v}from"./ProcessStepEditForm-DIujcNKk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DZvmLK4a.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BeXwD1j5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Ijyfiz00.js";import"./createLucideIcon-C4HzpD4h.js";import"./scale-CUNlVrVA.js";import"./flask-conical-C2Qo2KZy.js";import"./square-pen-o6Fee8MC.js";import"./index-B2sStGCH.js";import"./index-DgmKe9t2.js";import"./index-CWXQirQB.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Dc13VlrT.js";import"./form-provider-CDeP-6gt.js";import"./numeric-defaults-Da8AK_45.js";import"./form-ab2wSCiE.js";import"./slot-BEEJjsKr.js";import"./useRender-DtjCEldY.js";import"./useRenderElement-C-4xE0Tj.js";import"./index.esm-DSBIGbeF.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Cep8wgGq.js";import"./tooltip-core-Dql0gYXO.js";import"./tooltip-BA6J54Cn.js";/* empty css                 */import"./overlay-anchored-Cd4lOIM_.js";import"./TooltipProvider-DUvlrGN9.js";import"./ReactStore-ynz4KxX4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CWbMNCow.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIpmqs2k.js";import"./with-selector-BIjRgZQ-.js";import"./FloatingRootStore-gQjdyyuN.js";import"./useOpenChangeComplete-VHPLWzMe.js";import"./useAnimationFrame-DQkhMjpF.js";import"./useOnMount-4Fe3eXBu.js";import"./useTimeout-MgtvuwX8.js";import"./useTransitionStatus-BGHBi9tQ.js";import"./store-nevYmwNe.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DDcj5vKZ.js";import"./useBaseUiId-CO02bo3d.js";import"./safePolygon-FcpdVg_Z.js";import"./useFocus-CigDy9W_.js";import"./usePopupHandleStore-Cgamlkr_.js";import"./FloatingPortalLite-C_hCUef9.js";import"./usePositioner-B_5HIfZd.js";import"./DirectionContext-D4Bhp0so.js";import"./as-child-button-CdD33pwj.js";import"./overlay-events-C2v5YSm2.js";/* empty css                            */import"./PopoverPopup-D03DnROs.js";import"./useButton-GmnsL-s4.js";import"./useTriggerFocusGuards-BT5PwDdb.js";import"./useOpenInteractionType-5-ghL4X7.js";import"./useValueChanged-VsjMvpcE.js";import"./inertValue-K5M7N8sp.js";import"./useTriggerSwitchTransition-DoLxlsVc.js";import"./useAnchoredPopupScrollLock-B9HpiL2C.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DcQBLkj3.js";import"./PreviewCardPopup-DSYZCEUI.js";import"./use-group-length-6pW5wUX0.js";import"./circle-question-mark-Bim6LksJ.js";import"./triangle-alert-ncGMpGa8.js";import"./input-BhAaqIPs.js";import"./field-presentation-DcgQTtcA.js";/* empty css                    */import"./textarea-autosize-CJSP7BB1.js";import"./textarea-autosize-CPC76Um0.js";import"./form-context-BtkWMyxb.js";import"./button-D3ngEmW2.js";import"./index-B8k91cqS.js";import"./Indicator-QENL9Nbm.js";import"./Button-Br5MRwqy.js";import"./loader-circle-BiXCc7YT.js";import"./useReportStepDraft-DbXLiDiO.js";import"./useTranslation-CnIGzZmF.js";import"./x-DAm-tIxv.js";import"./check-DdJnLVrJ.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
