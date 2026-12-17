import{i as o}from"./iframe-DmT36txJ.js";import{H as b}from"./store-CM0GnQUm.js";import{P as v}from"./ProcessStepEditForm-_STUYv4g.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CVls2hUR.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CamAgTWj.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-zcST2vKH.js";import"./createLucideIcon-DA1k4Mg_.js";import"./scale-Dvnw0nyv.js";import"./flask-conical-BFF-wkEj.js";import"./square-pen-BMKzq9Cq.js";import"./index-BrKCLzau.js";import"./index-huqZoExd.js";import"./index-BIJPiZvI.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BZA2HtHG.js";import"./form-provider-BBI2LRoU.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-BmmqMatq.js";import"./slot-CxzD90YJ.js";import"./useRender-DWoQ0tpy.js";import"./useRenderElement-BGiW4-44.js";import"./index.esm-Br1SdNcu.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Bp9DDNHJ.js";import"./tooltip-core-DAlXvpD-.js";import"./tooltip-CQiXuyZG.js";/* empty css                 */import"./overlay-anchored-C3WPpt3R.js";import"./TooltipProvider-CYTMbzg5.js";import"./ReactStore-CPCBxJd-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CGY_89vY.js";import"./useIsoLayoutEffect-DcF_A7ta.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9xXMgxR.js";import"./with-selector-1yfeg8BW.js";import"./FloatingRootStore-CMivMYh8.js";import"./useOpenChangeComplete-BvGKX_5K.js";import"./useAnimationFrame-DOulkLTq.js";import"./useOnMount-DBiDATVR.js";import"./useTimeout-CXWTuvPf.js";import"./useTransitionStatus-Iuyue52Q.js";import"./store-Do1g5fNY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bok1gy6o.js";import"./useBaseUiId-324eSIC4.js";import"./safePolygon-fVj44IuO.js";import"./useFocus-Doa_EjkO.js";import"./usePopupHandleStore-zxS4B6pg.js";import"./FloatingPortalLite-Cr1TxAOE.js";import"./usePositioner-DkU-izN-.js";import"./DirectionContext-afgOTGW3.js";import"./as-child-button-BhqWm59-.js";import"./overlay-events-BlIHYsv5.js";/* empty css                            */import"./PopoverPopup-B1VJ9fW_.js";import"./useButton-OYxZZYKg.js";import"./useTriggerFocusGuards-ChCpw7Nj.js";import"./useOpenInteractionType-CpYV-QlR.js";import"./useValueChanged-BN4fhzSF.js";import"./inertValue-Cr0cyC5x.js";import"./useTriggerSwitchTransition-B755CPyM.js";import"./useAnchoredPopupScrollLock-BJOsa20z.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-9eBfkB_I.js";import"./PreviewCardPopup-CY6B1oHB.js";import"./use-group-length-BvF1tuUh.js";import"./circle-question-mark-Am8IMD3l.js";import"./triangle-alert-CkHOLonb.js";import"./input-ChKnmFE8.js";import"./field-presentation-BicwlNZt.js";/* empty css                    */import"./textarea-autosize-B_jG1f7-.js";import"./textarea-autosize-veeusWyP.js";import"./form-context-Cr1IxSUS.js";import"./button-DX7rnRt7.js";import"./index-B8k91cqS.js";import"./Indicator-UOr1NP2O.js";import"./Button-BDPN9hXo.js";import"./loader-circle-RiBd7hxc.js";import"./useReportStepDraft-C-b8Wfhp.js";import"./useTranslation-COK5jVkW.js";import"./x-BCMJtoJ1.js";import"./check-D2JdcczT.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
