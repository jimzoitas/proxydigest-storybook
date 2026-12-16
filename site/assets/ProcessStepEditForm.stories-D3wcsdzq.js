import{i as o}from"./iframe-BrubTaL8.js";import{H as b}from"./store-CV1ThyiD.js";import{P as v}from"./ProcessStepEditForm-D1gc3_WI.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DmgWJGJt.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Cq6SdZPR.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Blo1MEiY.js";import"./createLucideIcon-Bu2x5cpl.js";import"./scale-gEVL6d7m.js";import"./flask-conical-BvFq9VrF.js";import"./square-pen-BIq7Mqsb.js";import"./index-5lOJA0iY.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DE9_2Xlg.js";import"./form-provider-C3AZcew5.js";import"./numeric-defaults-DSEJjs7i.js";import"./form-BXQW94sb.js";import"./slot-BSicZg6k.js";import"./useRender-QVDTRp8E.js";import"./useRenderElement-CeePj39s.js";import"./index.esm-CnRWAxYo.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-YA_1Z75z.js";import"./tooltip-core-CVv-XJoQ.js";import"./tooltip-C9G5RguV.js";/* empty css                 */import"./overlay-anchored-Cze_N25I.js";import"./TooltipProvider-91QuEQOr.js";import"./ReactStore-Ps-UWKrB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C9jRm6d3.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9rFqith.js";import"./with-selector-DFqxk3FR.js";import"./FloatingRootStore-BbG_-Eiv.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./useOnMount-Btkzxq5S.js";import"./useTimeout-DuJySYIr.js";import"./useTransitionStatus-DEyCjyk1.js";import"./store-DaWY83ZS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DbIyIU0g.js";import"./useBaseUiId-HimflKzK.js";import"./safePolygon-kry6DhSZ.js";import"./useFocus-DePNnZcw.js";import"./usePopupHandleStore-B_mji-eE.js";import"./FloatingPortalLite-Dkk4UGAI.js";import"./usePositioner-CDWxFGvk.js";import"./DirectionContext-Bz-5iaJO.js";import"./as-child-button-D4x-axm-.js";import"./overlay-events-gxUIUOTz.js";/* empty css                            */import"./PopoverPopup-NlVIkbvN.js";import"./useButton-BaD7nFHk.js";import"./useTriggerFocusGuards-C6e1WF-a.js";import"./useOpenInteractionType-D6RuaDa9.js";import"./useValueChanged-BddzW3hZ.js";import"./inertValue-CUrIKAU6.js";import"./useTriggerSwitchTransition-D83xfk-p.js";import"./useAnchoredPopupScrollLock-DeJc0s-Y.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Crlr-Vub.js";import"./PreviewCardPopup-CTUpw3u4.js";import"./use-group-length-RMtMK-XH.js";import"./circle-question-mark-BmOQmPrj.js";import"./triangle-alert-DCabKLtO.js";import"./input-B9khj9Ry.js";import"./field-presentation-d7YrYjj0.js";/* empty css                    */import"./textarea-autosize-BGXCnfU-.js";import"./textarea-autosize-B2ZtjXEc.js";import"./form-context-RXQwzDB0.js";import"./button-CFUSI4Kq.js";import"./index-B8k91cqS.js";import"./Indicator-Tg1aAKFA.js";import"./Button-0Z12Q3xW.js";import"./loader-circle-DLgwbxwD.js";import"./useReportStepDraft-DozX6xG3.js";import"./useTranslation-BtSfbbd6.js";import"./x-BShuFO6g.js";import"./check-DMny3qXd.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
