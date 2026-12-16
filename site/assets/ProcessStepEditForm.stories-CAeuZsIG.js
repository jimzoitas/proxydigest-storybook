import{i as o}from"./iframe-Cq0FzqGP.js";import{H as b}from"./store-D2nU5v2s.js";import{P as v}from"./ProcessStepEditForm-DHyfOzTy.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-euxYiuwy.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DXCncC1O.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BME5tZGO.js";import"./createLucideIcon-CPHZC6SH.js";import"./scale-CQI8K0Bg.js";import"./flask-conical-Db_2F7ga.js";import"./square-pen-CHgO8G3d.js";import"./index-CgNGUZHu.js";import"./index-DyMwBoYK.js";import"./index-8IVUTq3J.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-MB5G5bEl.js";import"./form-provider-CF_24HTW.js";import"./numeric-defaults-Vreoz46H.js";import"./form-8Zuqz-6z.js";import"./slot-BNyB-jIO.js";import"./useRender-yz0QPwAv.js";import"./useRenderElement-CPc6_VJv.js";import"./index.esm-CYb5Pov-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-B8w6b5fd.js";import"./tooltip-core-CtJdUV7-.js";import"./tooltip-B0uxSRw6.js";/* empty css                 */import"./overlay-anchored-B5HD0wYN.js";import"./TooltipProvider-RqEpg4dk.js";import"./ReactStore-O1aeXhln.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts--n9IShq8.js";import"./useIsoLayoutEffect-BzpyiqH4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-sTxiHb9N.js";import"./with-selector-C-CUhB3S.js";import"./FloatingRootStore-CQ_Pa8k2.js";import"./useOpenChangeComplete-7y5DLATX.js";import"./useAnimationFrame-B4vwVrUK.js";import"./useOnMount-DJ79A94A.js";import"./useTimeout-4ELH1jn1.js";import"./useTransitionStatus-ByQ7zztp.js";import"./store-CaH_fJBa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-hTvDnzf6.js";import"./useBaseUiId-PS4GeQJ1.js";import"./safePolygon-9Of2eB8S.js";import"./useFocus-BIqLJ8Jz.js";import"./usePopupHandleStore-CeGdPG9Y.js";import"./FloatingPortalLite-DycuOaRi.js";import"./usePositioner-DvVwYtcf.js";import"./DirectionContext-BrHa6tvj.js";import"./as-child-button-B1uafFfH.js";import"./overlay-events-BDWZBAbS.js";/* empty css                            */import"./PopoverPopup-BxT9gZG7.js";import"./useButton-BRGtowih.js";import"./useTriggerFocusGuards-UGjgiXo7.js";import"./useOpenInteractionType-DEVhWPCu.js";import"./useValueChanged-0OV5UAxp.js";import"./inertValue-CLjrn2Cg.js";import"./useTriggerSwitchTransition-Cn7-Uv4v.js";import"./useAnchoredPopupScrollLock-BaqyOZ-S.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BmfC3WDZ.js";import"./PreviewCardPopup-BtqkJ48M.js";import"./use-group-length-Be3Tzbb9.js";import"./circle-question-mark-BF7X5tT8.js";import"./triangle-alert-n5knkFqP.js";import"./input-Cero1-Z-.js";import"./field-presentation-DgIdMfUE.js";/* empty css                    */import"./textarea-autosize-BG1w81f9.js";import"./textarea-autosize-DSYErz9Q.js";import"./form-context-BYZ-OAFs.js";import"./button-C4YMe27S.js";import"./index-B8k91cqS.js";import"./Indicator-BDhGfWfb.js";import"./Button-CzN5Yx34.js";import"./loader-circle-BFnZUhsr.js";import"./useReportStepDraft-EruLdo6N.js";import"./useTranslation-CYn3fQ0u.js";import"./x-CTBRgeJv.js";import"./check-CxJCr3tE.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
