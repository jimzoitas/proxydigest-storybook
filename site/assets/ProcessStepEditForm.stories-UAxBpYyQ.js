import{i as o}from"./iframe-DQpqE2pS.js";import{H as b}from"./store-CiAysbBJ.js";import{P as v}from"./ProcessStepEditForm-CVBN8daN.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-0jGClkpR.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DNvrDhQt.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CXvsb35k.js";import"./createLucideIcon-DDxnNHRJ.js";import"./scale-VVdsrDmY.js";import"./flask-conical-DuKJK1Mb.js";import"./square-pen-D8ahFAxJ.js";import"./index-D5yYc7L7.js";import"./index-274SXzC4.js";import"./index-BuxRfbHs.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-PuHtcL6a.js";import"./form-provider-DZdJm-7b.js";import"./numeric-defaults-C8oNDY07.js";import"./form-BMNry5As.js";import"./slot-Ce4_MghQ.js";import"./useRender-DrB68xjM.js";import"./useRenderElement-HJJlASpx.js";import"./index.esm-Dt6OPgAr.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-_InqgR4J.js";import"./tooltip-core-1ZCaJyf9.js";import"./tooltip-CFX42P4T.js";/* empty css                 */import"./overlay-anchored-hlXBv8EH.js";import"./TooltipProvider-zBB1wf29.js";import"./ReactStore-eQDRcgU1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BgEWQaqm.js";import"./useIsoLayoutEffect-D-e6sDfw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CnKBI8rt.js";import"./with-selector-B4oTYoCS.js";import"./FloatingRootStore-D3P0DKFN.js";import"./useOpenChangeComplete-Dm6076-A.js";import"./useAnimationFrame-93VAhs9T.js";import"./useOnMount-C1dheb-X.js";import"./useTimeout-Ds-KvK0t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-8RXFzGdB.js";import"./store-CZWxX8Zw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ByjLnbNl.js";import"./useBaseUiId-ClTkTujT.js";import"./safePolygon-BJse-13c.js";import"./useFocus-B-8iweQT.js";import"./usePopupHandleStore-D6OJ0KW8.js";import"./FloatingPortalLite-Dgczfe68.js";import"./usePositioner-C-cMwdD_.js";import"./DirectionContext-BZi2DdLR.js";import"./as-child-button-DByE8aJm.js";import"./overlay-events-BO0t6IPQ.js";/* empty css                            */import"./PopoverPopup-CYy9b8Ro.js";import"./useButton-Cp-qhn6C.js";import"./useTriggerFocusGuards-BCrsQgrd.js";import"./useOpenInteractionType-D45EnSKN.js";import"./useValueChanged-CMmeT5W5.js";import"./inertValue-CrfpI9rZ.js";import"./useTriggerSwitchTransition-BFgKihV9.js";import"./useAnchoredPopupScrollLock-CcTuHaQj.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dj0ViijW.js";import"./PreviewCardPopup-DQpugWIX.js";import"./use-group-length-DbdomeFm.js";import"./circle-question-mark-NNUpx_oD.js";import"./triangle-alert-uMO4fD4b.js";import"./input-DptltzFL.js";import"./field-presentation-D9psN4WF.js";/* empty css                    */import"./textarea-autosize-C4COiOMv.js";import"./textarea-autosize-DAkRon6_.js";import"./form-context-CwBKoIMu.js";import"./button-MWEJ2_tz.js";import"./index-B8k91cqS.js";import"./Indicator-BJvUTjik.js";import"./Button-C0cnLiXy.js";import"./loader-circle-CBVNzx4Y.js";import"./useReportStepDraft-J8cmL2BR.js";import"./useTranslation-CWCZ0ZyR.js";import"./x-tPAbNted.js";import"./check-7xtMvzlD.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
