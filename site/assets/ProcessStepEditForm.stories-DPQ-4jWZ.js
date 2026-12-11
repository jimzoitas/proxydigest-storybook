import{i as o}from"./iframe-XsTk5F-n.js";import{F as b}from"./store-CMgGByaZ.js";import{P as v}from"./ProcessStepEditForm-BSOB_KiT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-C7YcZP68.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CWl3Lm4-.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BXC4Sh7R.js";import"./createLucideIcon-D1NMEdAH.js";import"./scale-BoBdUUVC.js";import"./flask-conical-6EUiwj7E.js";import"./square-pen-D0OtiBxh.js";import"./index-Bac9TR_P.js";import"./index-3_0ffx3W.js";import"./index-CEK8MzIC.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CdjINaoj.js";import"./form-provider-DqvYpsWN.js";import"./numeric-defaults-RYMSUR0g.js";import"./form-gZKtYd-F.js";import"./slot-vUrsUSNn.js";import"./useRender-D7VMPl2X.js";import"./useRenderElement-BGum_07c.js";import"./index.esm-DjbwPH0n.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BRaARvIg.js";import"./tooltip-core-CKjtruiH.js";import"./tooltip-B_DmwrEx.js";/* empty css                 */import"./overlay-anchored-QA24R71l.js";import"./TooltipProvider-DZPuNQcl.js";import"./ReactStore-BX2DiXwg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B4Df-Ks3.js";import"./useIsoLayoutEffect-CirTU0n9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-eOoa38Q3.js";import"./with-selector-Yb1uLbqL.js";import"./FloatingRootStore-Cx7Mfkfm.js";import"./useOpenChangeComplete-QeLdDpzL.js";import"./useAnimationFrame-Dxhq4hUK.js";import"./useOnMount-CrP3Y-1O.js";import"./useTimeout-BZgI-gHG.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-nXfd3m1d.js";import"./store-Dg41Yprp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C7nh55wq.js";import"./useBaseUiId-SxLnJoyx.js";import"./safePolygon-BeQFn2pr.js";import"./useFocus-BUhOKrFV.js";import"./usePopupHandleStore-BhOop2ts.js";import"./FloatingPortalLite-DquPXdWS.js";import"./usePositioner-BU32Sutm.js";import"./DirectionContext-BFLsdKG4.js";import"./as-child-button-DOFRmE8M.js";import"./overlay-events-Dmce-8f1.js";/* empty css                            */import"./PopoverPopup-9shvmovz.js";import"./useButton-BcCgx7BY.js";import"./useTriggerFocusGuards-EnFce5VX.js";import"./useOpenInteractionType-BsiT_L9X.js";import"./useValueChanged-BcGDfJJN.js";import"./inertValue-D27p_Oxp.js";import"./useTriggerSwitchTransition-LRM53nZm.js";import"./useAnchoredPopupScrollLock-B_L2-exP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BSiIzAtR.js";import"./PreviewCardPopup-J1x29Qvy.js";import"./use-group-length-C7as1xhD.js";import"./circle-question-mark-C31VI-JA.js";import"./triangle-alert-Dk9Fu4UJ.js";import"./input-Csdf5SqJ.js";import"./field-presentation-DDiW0OfJ.js";/* empty css                    */import"./textarea-autosize-PVBS372W.js";import"./textarea-autosize-pyavqBjt.js";import"./form-context-Cqj05E4c.js";import"./button-DxLOpFVl.js";import"./index-B8k91cqS.js";import"./Indicator-CtcnpDoH.js";import"./Button-D8a-_KUM.js";import"./loader-circle-CB1YlFGL.js";import"./useReportStepDraft-CmFmwqnT.js";import"./useTranslation-CP_I0BCA.js";import"./x-DQUlPVOX.js";import"./check-944agExq.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
