import{i as o}from"./iframe-K1R4CZVx.js";import{G as b}from"./store-BLdNri_T.js";import{P as v}from"./ProcessStepEditForm-Dk0Ji6wV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DaIlAeFp.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Cu1iVjB6.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DvA0H1TF.js";import"./createLucideIcon-DRdgpoQP.js";import"./scale-CaYw3b2_.js";import"./flask-conical-DIR2XGCG.js";import"./square-pen-Dvnjo5pE.js";import"./index-BE_x31_X.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CshsCbDR.js";import"./form-provider-2bzdKTu6.js";import"./numeric-defaults-Da8AK_45.js";import"./form-ZmE3r3SF.js";import"./slot-JIvDKbzA.js";import"./useRender-D6xiNMxE.js";import"./useRenderElement-BopUc8DD.js";import"./index.esm-C9tsE341.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-7VNDIxSz.js";import"./tooltip-core-OYWfCn91.js";import"./tooltip-lfFEhDCz.js";/* empty css                 */import"./overlay-anchored-Rfux7jdZ.js";import"./TooltipProvider-BkWTmBDB.js";import"./ReactStore-s7IYDL4T.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D8LWbB_E.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B1o38HnF.js";import"./with-selector-DoKHu1VW.js";import"./FloatingRootStore-BO5FXFvi.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./useAnimationFrame-D2IQmd1c.js";import"./useOnMount-BUqiGc4H.js";import"./useTimeout-BP4C7i29.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./store-DmcBanQr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Dxr83XH1.js";import"./useBaseUiId-D75qQ82V.js";import"./safePolygon-BskZebMG.js";import"./useFocus-kfjoOp4B.js";import"./usePopupHandleStore-BwcIJwNQ.js";import"./FloatingPortalLite-CnjvBG62.js";import"./usePositioner-CzVWhKvX.js";import"./DirectionContext-DqzhWl7E.js";import"./as-child-button-NJQ5qqy2.js";import"./overlay-events-DFs8v9tP.js";/* empty css                            */import"./PopoverPopup-BdwOkUbG.js";import"./useButton-BPGCWeRx.js";import"./useTriggerFocusGuards-D3iYFLqb.js";import"./useOpenInteractionType-B0GAi7Zl.js";import"./useValueChanged-BcrdzY64.js";import"./inertValue-3rF6Ztgn.js";import"./useTriggerSwitchTransition-Q_8cg3Lr.js";import"./useAnchoredPopupScrollLock-Dy5AfkCK.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CTI7WWQ1.js";import"./PreviewCardPopup-dinPpaHl.js";import"./use-group-length-6QHbYk1r.js";import"./circle-question-mark-C_naKI1r.js";import"./triangle-alert-AQx52OmZ.js";import"./input-L4fqd_Ub.js";import"./field-presentation-B3OAdzBH.js";/* empty css                    */import"./textarea-autosize-Dol8YQ7Q.js";import"./textarea-autosize-DalQ8ApC.js";import"./form-context-DSeboNyQ.js";import"./button-UZHv81v2.js";import"./index-B8k91cqS.js";import"./Indicator-BSbOZVod.js";import"./Button-C7d2TF4Z.js";import"./loader-circle-S_WldxT7.js";import"./useReportStepDraft-Bt_1ZgL7.js";import"./useTranslation-C7A0Txgo.js";import"./x-zBVZhFMx.js";import"./check-DI-BZSO8.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
