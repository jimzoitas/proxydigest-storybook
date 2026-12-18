import{i as o}from"./iframe-BpFKmz7z.js";import{H as b}from"./store-C2VaNlJo.js";import{P as v}from"./ProcessStepEditForm-DdnLtQKK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BmJ4CQu3.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BWpzqgu2.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-D6lEbhcu.js";import"./createLucideIcon-BDbBdcHb.js";import"./scale-grvC2Y8c.js";import"./flask-conical-BvS2sqsR.js";import"./square-pen-C8g81YxV.js";import"./index-B5sznqnw.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DOkNoM2Q.js";import"./form-provider-CAYwx6M4.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-ChDX9vTS.js";import"./slot-B7BLI3ea.js";import"./useRender-Bjrjcuyc.js";import"./useRenderElement-BMpKdsTn.js";import"./index.esm-CtAQraSj.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Dc2PjjNC.js";import"./tooltip-core-Cxv9bont.js";import"./tooltip-JPUpreZn.js";/* empty css                 */import"./overlay-anchored-B1kGDO9O.js";import"./TooltipProvider-BxkHMMTL.js";import"./ReactStore-CA8wQtHp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BymtMScj.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./FloatingRootStore-DSNKSLWH.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./useAnimationFrame-CvOhL4WE.js";import"./useOnMount-Mi5DRSMw.js";import"./useTimeout-Ck53_DJh.js";import"./useTransitionStatus-BbSL-QeV.js";import"./store-D2ezIuTN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DYOmnyV6.js";import"./useBaseUiId-CBfEQRG-.js";import"./safePolygon-CBbHuj_k.js";import"./useFocus-Dq9-Qws7.js";import"./usePopupHandleStore-DIryhsKI.js";import"./FloatingPortalLite-ChGnuEs4.js";import"./usePositioner-B7i3hDJU.js";import"./DirectionContext-DSKI1vgP.js";import"./as-child-button-D-XwoxmC.js";import"./overlay-events-D8lqNvd7.js";/* empty css                            */import"./PopoverPopup-CCWtH6G-.js";import"./useButton-WPJiEmu4.js";import"./useTriggerFocusGuards-D0_blpl-.js";import"./useOpenInteractionType-TGPWbrjL.js";import"./useValueChanged-xSxq7zk2.js";import"./inertValue-C2-LQu7N.js";import"./useTriggerSwitchTransition-qKDN0bhQ.js";import"./useAnchoredPopupScrollLock-DO46aT8q.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dx5gX3Uu.js";import"./PreviewCardPopup-DObOA8Gl.js";import"./use-group-length-CuOTZhAT.js";import"./circle-question-mark-DynOAjpr.js";import"./triangle-alert-Mn1DWl36.js";import"./input-QP2p9a6F.js";import"./field-presentation-CpFBH26D.js";/* empty css                    */import"./textarea-autosize-DVyC6l3p.js";import"./textarea-autosize-DU-5V3dd.js";import"./form-context-C3Rnd36n.js";import"./button-BaBq9nve.js";import"./index-B8k91cqS.js";import"./Indicator-CLoMpOeu.js";import"./Button-C5VpyF7Y.js";import"./loader-circle-CjRdXuYM.js";import"./useReportStepDraft-qU1lpyt4.js";import"./useTranslation-sizE0eQG.js";import"./x-BtUMLwYv.js";import"./check-DPBHXsiY.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
