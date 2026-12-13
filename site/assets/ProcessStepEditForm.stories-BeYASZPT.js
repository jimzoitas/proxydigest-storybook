import{i as o}from"./iframe-C_NajCmv.js";import{F as b}from"./store-6dIrjDyc.js";import{P as v}from"./ProcessStepEditForm-B5wsUtaq.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CwBL9n-O.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-j_L_xOP9.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BY6jCocx.js";import"./createLucideIcon-ByL-zeXo.js";import"./scale-BVXtDTiF.js";import"./flask-conical-6giTEjbh.js";import"./square-pen-D-O_PAuU.js";import"./index-BOqeUc8B.js";import"./index-CS6ffT-t.js";import"./index-VV9ZD8Pt.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-YfilcqsS.js";import"./form-provider-BWuGwkg2.js";import"./numeric-defaults-RYMSUR0g.js";import"./form-DszmD3EY.js";import"./slot-BWZkYnoK.js";import"./useRender-BljVlRtP.js";import"./useRenderElement-Oky_yZGk.js";import"./index.esm-CsSNItQ9.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-CzPTwqLw.js";import"./tooltip-core-F2yg7rFy.js";import"./tooltip-DPXcn1FV.js";/* empty css                 */import"./overlay-anchored-D3Zts6NB.js";import"./TooltipProvider-BRIhHmOY.js";import"./ReactStore-AoiImyjh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-j7CBh-oR.js";import"./useIsoLayoutEffect-Bj64rDrn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CcbTaWZo.js";import"./with-selector-DZhfx1XJ.js";import"./FloatingRootStore-Bvjnv4X8.js";import"./useOpenChangeComplete-Dh_an8cN.js";import"./useAnimationFrame-Bz7C0rTf.js";import"./useOnMount-C2vAr-ka.js";import"./useTimeout-D1FrifUv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C31eigT1.js";import"./store-B0fGSfLv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-QHKzMfH4.js";import"./useBaseUiId-D_BajZXG.js";import"./safePolygon-BDTHIObP.js";import"./useFocus-RQnf9PLX.js";import"./usePopupHandleStore-BP_EayYV.js";import"./FloatingPortalLite-Db8jg2R2.js";import"./usePositioner-CSs8aGmG.js";import"./DirectionContext-sU5yFv96.js";import"./as-child-button-CgUH1-1W.js";import"./overlay-events-CT-Ih2KT.js";/* empty css                            */import"./PopoverPopup-7VIGOUE8.js";import"./useButton-BfMGQ_qT.js";import"./useTriggerFocusGuards-DQ522134.js";import"./useOpenInteractionType-CZGIxFvd.js";import"./useValueChanged-Ckbowpbr.js";import"./inertValue-DsPTeTQ3.js";import"./useTriggerSwitchTransition-ilO0ZESH.js";import"./useAnchoredPopupScrollLock-5OtsMAjx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-kLoJlMCJ.js";import"./PreviewCardPopup-BYwby8Fl.js";import"./use-group-length-iHOWXoNs.js";import"./circle-question-mark-DA6ko8XP.js";import"./triangle-alert-DtwUzbAQ.js";import"./input-D_b0SzEp.js";import"./field-presentation-vpeWAS0s.js";/* empty css                    */import"./textarea-autosize-KQaHiibb.js";import"./textarea-autosize-DQc797OB.js";import"./form-context-CJG5yFzY.js";import"./button-CAZpDB33.js";import"./index-B8k91cqS.js";import"./Indicator-BjOqzFMH.js";import"./Button-BS5N4hD0.js";import"./loader-circle-EaYISQpa.js";import"./useReportStepDraft-rImuV_zr.js";import"./useTranslation-BpiV2z6-.js";import"./x-BYt69wnI.js";import"./check-BrgJQX22.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
