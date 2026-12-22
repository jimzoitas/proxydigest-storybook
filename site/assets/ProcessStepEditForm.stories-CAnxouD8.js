import{i as o}from"./iframe-Dxr7CVIE.js";import{G as b}from"./store-Bol1yF43.js";import{P as v}from"./ProcessStepEditForm-DzkHkoHF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CdYfp3Sn.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DEFoA5nT.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CmbXqsin.js";import"./createLucideIcon-Cwx1vhk1.js";import"./scale-CJ5JGXEA.js";import"./flask-conical-De6kp0B2.js";import"./square-pen-Be1jlCfJ.js";import"./index-gARuyIcV.js";import"./index-BOLwkZTI.js";import"./index-CJ9iHKvi.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CBsn7CQU.js";import"./form-provider-DRIhihGn.js";import"./numeric-defaults-sbxQajHi.js";import"./form-CM3TkaLW.js";import"./slot-D0up52cd.js";import"./useRender-DF-cvTnJ.js";import"./useRenderElement-DvoHItal.js";import"./index.esm-D7Uo1k-k.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BrsHY-a0.js";import"./tooltip-core-BDaFP0rw.js";import"./tooltip-BMlTwKLm.js";/* empty css                 */import"./overlay-anchored-B_Cra-G1.js";import"./TooltipProvider-DtAKS2dE.js";import"./ReactStore-Cx8VfdJV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BFoQs12W.js";import"./useIsoLayoutEffect-CUi-MD0V.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BLlTy3cE.js";import"./with-selector-DjFx6Pp6.js";import"./FloatingRootStore-Zf4nKGeW.js";import"./useOpenChangeComplete-BozKz8Hs.js";import"./useAnimationFrame-BVHBBlDP.js";import"./useOnMount-jO5yLTcY.js";import"./useTimeout-C7URB-Lg.js";import"./useTransitionStatus-3ZiMSfgv.js";import"./store-CaqJTLtn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ogD5FjGB.js";import"./useBaseUiId-DYi_bsYB.js";import"./safePolygon-BkmjwbUA.js";import"./useFocus-CW56JPPF.js";import"./usePopupHandleStore-B6sxngwG.js";import"./FloatingPortalLite-NuidKsAp.js";import"./usePositioner-Ck2op_yL.js";import"./DirectionContext-hiIylarO.js";import"./as-child-button-Bt70nhNj.js";import"./overlay-events-CwWKakUl.js";/* empty css                            */import"./PopoverPopup-BBbIi-Ae.js";import"./useButton-L8v5M9ol.js";import"./useTriggerFocusGuards-Wto24-O9.js";import"./useOpenInteractionType-CB5VPUx-.js";import"./useValueChanged-CY08bFCS.js";import"./inertValue-B1XldobL.js";import"./useTriggerSwitchTransition-DQTtC0-m.js";import"./useAnchoredPopupScrollLock-yRe6KBjU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BIatfnJi.js";import"./PreviewCardPopup-CMb86G3t.js";import"./use-group-length-PDwzKduq.js";import"./circle-question-mark-CNwmuX72.js";import"./triangle-alert-D6220_1s.js";import"./input-CGhu3Bup.js";import"./field-presentation-C4_N3uuW.js";/* empty css                    */import"./textarea-autosize-ns0Yl3Dk.js";import"./textarea-autosize-Cp_iZkV2.js";import"./form-context-C_2dWmlA.js";import"./button-BmM8jIqQ.js";import"./index-B8k91cqS.js";import"./Indicator-DM2WRmnw.js";import"./Button-DiufFq6A.js";import"./loader-circle-DKeoubP4.js";import"./useReportStepDraft-DppUEnaj.js";import"./useTranslation-C3Uqj-KE.js";import"./x-B_zFRhBK.js";import"./check-55kQhKNh.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
