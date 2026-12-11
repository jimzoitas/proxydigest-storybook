import{i as o}from"./iframe-D4wypHJ6.js";import{F as b}from"./store-BURwxCfA.js";import{P as v}from"./ProcessStepEditForm-ic8IoDET.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-C16mLmqg.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Bo_oPuTd.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Tft1cr3h.js";import"./createLucideIcon-CgbRoxkD.js";import"./scale-BzN5cVc6.js";import"./flask-conical-B-MvY6xr.js";import"./square-pen-wDLV-e1R.js";import"./index-CgkCL-gF.js";import"./index-BrPsrRZX.js";import"./index-Bj56nrCu.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B6_JO6j_.js";import"./form-provider-BKjtH-as.js";import"./numeric-defaults-ob1_9KxY.js";import"./form-C0RgKtCE.js";import"./slot-DNVke5Nv.js";import"./useRender-BFEP4oiO.js";import"./useRenderElement-DkSZA_VI.js";import"./index.esm-kvwl0tga.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BNrv9GMf.js";import"./tooltip-core-B24JRGEW.js";import"./tooltip-DF-D_bl5.js";/* empty css                 */import"./overlay-anchored-CSvPUUCM.js";import"./TooltipProvider-CaWts6ub.js";import"./ReactStore-Df_FTOgd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CvUKBuVG.js";import"./useIsoLayoutEffect-xuSdYMOu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-XqRi-38L.js";import"./with-selector-SBUcsWy_.js";import"./FloatingRootStore-BKhZTNb6.js";import"./useOpenChangeComplete-BXkpgCRj.js";import"./useAnimationFrame-D9m7YVkp.js";import"./useOnMount-BYiJwIWV.js";import"./useTimeout-ChnTSlWy.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-COxHqkq2.js";import"./store-B-JoUK9Y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B2_5_9Eu.js";import"./useBaseUiId-PGIT4f3H.js";import"./safePolygon-C-0Famem.js";import"./useFocus-D1TF5gti.js";import"./usePopupHandleStore-CMRqlxzQ.js";import"./FloatingPortalLite-B4WE9NET.js";import"./usePositioner-DzxuY76F.js";import"./DirectionContext-BjtbnZL7.js";import"./as-child-button-CSIbdV8Q.js";import"./overlay-events-71RsVUdc.js";/* empty css                            */import"./PopoverPopup-dJbYzXil.js";import"./useButton-93xT5wkQ.js";import"./useTriggerFocusGuards-D0oVuKje.js";import"./useOpenInteractionType-jvOqihOC.js";import"./useValueChanged-Dm6jjCCs.js";import"./inertValue-LPXeMeX1.js";import"./useTriggerSwitchTransition-7_03ChLe.js";import"./useAnchoredPopupScrollLock-BBhIDZG9.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-tFqMCZ9f.js";import"./PreviewCardPopup-DUFO4cgp.js";import"./use-group-length-exzC4tJN.js";import"./circle-question-mark-D_MrtqQ3.js";import"./triangle-alert-dfcNgPor.js";import"./input-B2V04Z2I.js";import"./field-presentation-CxH9XZvF.js";/* empty css                    */import"./textarea-autosize-DE7Jyq-b.js";import"./textarea-autosize-DuYlqWbC.js";import"./form-context-CmdpQ7Ro.js";import"./button-BMthaiLL.js";import"./index-B8k91cqS.js";import"./Indicator-B9WDjKew.js";import"./Button-Cm583iUN.js";import"./loader-circle-B21YgVmE.js";import"./useReportStepDraft-Bu6ofA3W.js";import"./useTranslation-hJjwa-Lk.js";import"./x-kN-IN4Y_.js";import"./check-B5VOXq6t.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
