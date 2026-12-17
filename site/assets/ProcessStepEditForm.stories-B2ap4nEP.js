import{i as o}from"./iframe-CtVhrnIN.js";import{H as b}from"./store-CaMeIDvV.js";import{P as v}from"./ProcessStepEditForm-SY2Ga-fh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DNer7Ni4.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CV8IewkI.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-N6h4rg-H.js";import"./createLucideIcon-OugvbQ-O.js";import"./scale-3OgZCOQj.js";import"./flask-conical-DcJ-D-Nm.js";import"./square-pen-nxO3WPfe.js";import"./index-B4y6Iama.js";import"./index-Cmhd5Xag.js";import"./index-o7_IAX6Q.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CccZi-j9.js";import"./form-provider-rSDgpCVa.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-ChZ4V0_H.js";import"./slot-tDk6F_YG.js";import"./useRender-gLB9qb_-.js";import"./useRenderElement-BBZ9Lunu.js";import"./index.esm-CBZR8AfP.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BbUwR6KT.js";import"./tooltip-core-QiSUOQwI.js";import"./tooltip-N6CjIjlp.js";/* empty css                 */import"./overlay-anchored-4BzYePiG.js";import"./TooltipProvider-DOPizatg.js";import"./ReactStore-B-aI_uyE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C5psDnsI.js";import"./useIsoLayoutEffect-D8cr1aQ2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CGEKviYi.js";import"./with-selector-BKohxYAz.js";import"./FloatingRootStore-AmuHUxfh.js";import"./useOpenChangeComplete-Db8kdGlr.js";import"./useAnimationFrame-k466lnBk.js";import"./useOnMount-CmXzTlEt.js";import"./useTimeout-CU55axPK.js";import"./useTransitionStatus-DxYXsUJs.js";import"./store-B67G2muQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-thjN-Jbx.js";import"./useBaseUiId-z7Hp2rrY.js";import"./safePolygon-CobPFG8n.js";import"./useFocus-DPkPeS4g.js";import"./usePopupHandleStore-BhAdkpOb.js";import"./FloatingPortalLite-CQy3PSfY.js";import"./usePositioner-DIrOMIhL.js";import"./DirectionContext-MxIGTBuT.js";import"./as-child-button-DEXAmNOa.js";import"./overlay-events-BZ4Q6j5F.js";/* empty css                            */import"./PopoverPopup-BIfksmch.js";import"./useButton-DiCPZDVi.js";import"./useTriggerFocusGuards-M95xaIbY.js";import"./useOpenInteractionType-CZFZ2rRw.js";import"./useValueChanged-QuN8NWf3.js";import"./inertValue-DEgGZzNL.js";import"./useTriggerSwitchTransition-B9jnAv0G.js";import"./useAnchoredPopupScrollLock-B6UFgePt.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-792nmmtK.js";import"./PreviewCardPopup-D2VT8rqi.js";import"./use-group-length-DbIepXSh.js";import"./circle-question-mark-BKoMXYid.js";import"./triangle-alert-T46jQ5Fa.js";import"./input-DDbL4dj8.js";import"./field-presentation-BDE73tMB.js";/* empty css                    */import"./textarea-autosize-Dotc5ket.js";import"./textarea-autosize-DUKoqa6D.js";import"./form-context-G44Ba00a.js";import"./button-CU296WPO.js";import"./index-B8k91cqS.js";import"./Indicator-jEV_cMJQ.js";import"./Button-i2YxXeEM.js";import"./loader-circle-BC566kFP.js";import"./useReportStepDraft-Bt9Y9uYA.js";import"./useTranslation-BZFoiew8.js";import"./x-DWDSwnAz.js";import"./check-CnvXW9uX.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
