import{i as o}from"./iframe-FUMz6OG1.js";import{H as b}from"./store-DXUuLSPi.js";import{P as v}from"./ProcessStepEditForm-BzM-uiTS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-mkmaiVe0.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D0dIqzcz.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C5NU7Imm.js";import"./createLucideIcon-DuD5w5Tt.js";import"./scale-B4rYxmve.js";import"./flask-conical-CsiFZuGd.js";import"./square-pen-av9GcFge.js";import"./index-Br_Ig0k3.js";import"./index-CVg8ps2b.js";import"./index-DqINSmE4.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DheCUWiv.js";import"./form-provider-DC_p1pTg.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-3OHM73XU.js";import"./slot-B9U5gU9m.js";import"./useRender-Bdl8YDFg.js";import"./useRenderElement-BjAF7kKr.js";import"./index.esm-CEpQSM0M.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-OipTBhEW.js";import"./tooltip-core-BMmB7Dsj.js";import"./tooltip-BNkuTbKv.js";/* empty css                 */import"./overlay-anchored-BkWzyNTK.js";import"./TooltipProvider-Do4HHi6x.js";import"./ReactStore-DX-rIyff.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DdtDrN12.js";import"./useIsoLayoutEffect-ITxlB06v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-gU0P9MXS.js";import"./with-selector-Cb6pDRVW.js";import"./FloatingRootStore-CIRtJOE6.js";import"./useOpenChangeComplete-BV53CWPA.js";import"./useAnimationFrame-DAbDC2qy.js";import"./useOnMount-DUvEehdB.js";import"./useTimeout-Bq7S0BSF.js";import"./useTransitionStatus-BM6Z4C5O.js";import"./store-DT3L07VD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C57qdzJ0.js";import"./useBaseUiId-C6fi_R8g.js";import"./safePolygon-C6rZsu54.js";import"./useFocus-D-7JQO1z.js";import"./usePopupHandleStore-CjSL4uXt.js";import"./FloatingPortalLite-DV4T0m8R.js";import"./usePositioner-DhY7l7ph.js";import"./DirectionContext-4ufRm6LT.js";import"./as-child-button-DRI-eByv.js";import"./overlay-events-NERjO7DB.js";/* empty css                            */import"./PopoverPopup-C5nbjXCJ.js";import"./useButton-BstOWMYH.js";import"./useTriggerFocusGuards-DuaaI8Xp.js";import"./useOpenInteractionType-CszOAB_Z.js";import"./useValueChanged-CmzciZTt.js";import"./inertValue-D1kwPKlQ.js";import"./useTriggerSwitchTransition-BhqYIERP.js";import"./useAnchoredPopupScrollLock-BAuTIphF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CYHCKeJw.js";import"./PreviewCardPopup-vXcT74p1.js";import"./use-group-length-CvYB5Qyl.js";import"./circle-question-mark-CtN9MoHV.js";import"./triangle-alert-DgtDhpPU.js";import"./input-B8VVG5m9.js";import"./field-presentation-BO9-Icq_.js";/* empty css                    */import"./textarea-autosize-B4rnJysr.js";import"./textarea-autosize-CiodtTCc.js";import"./form-context-KInQoMh2.js";import"./button-CexATdp1.js";import"./index-B8k91cqS.js";import"./Indicator-CFuwPfZz.js";import"./Button-Df_CX3gp.js";import"./loader-circle-CAhwvBXE.js";import"./useReportStepDraft-Baly2tcB.js";import"./useTranslation-BaubqwPe.js";import"./x-UTRApfpW.js";import"./check-C2byhCtU.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
