import{i as o}from"./iframe-DZlfZxgh.js";import{H as b}from"./store-CL1NZVCU.js";import{P as v}from"./ProcessStepEditForm-DzzAELXo.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CDEQhHkV.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BEw2-uE-.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CgDwRN_s.js";import"./createLucideIcon-DvlpatdI.js";import"./scale-jWIcKHO1.js";import"./flask-conical-CxbbaFpC.js";import"./square-pen-CLRHXInn.js";import"./index-BjI62BeS.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BOOBoQAx.js";import"./form-provider-BpVlSmES.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-C-1cwGkc.js";import"./slot-BABQliNN.js";import"./useRender-BCDGkYrN.js";import"./useRenderElement-BatM94ws.js";import"./index.esm-ppLTKbPm.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DyOLNqsL.js";import"./tooltip-core-Cf5BoF35.js";import"./tooltip-Ca3sDTNG.js";/* empty css                 */import"./overlay-anchored-Azgr4SxL.js";import"./TooltipProvider-BZzOQAt-.js";import"./ReactStore-CXBogrOo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-QSjOkyVD.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIQakX7N.js";import"./with-selector-f2NV4ki9.js";import"./FloatingRootStore-l7P0TtTF.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./useAnimationFrame-DWW5D_6g.js";import"./useOnMount-1wlILWuH.js";import"./useTimeout-BZrRLMR1.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./store-CLV0Y5XP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D5ESP1Wr.js";import"./useBaseUiId-CWs3DqZB.js";import"./safePolygon-CgSLW6QN.js";import"./useFocus-B3Lu5daF.js";import"./usePopupHandleStore-CBnUUYIH.js";import"./FloatingPortalLite-Dt1FY6Jm.js";import"./usePositioner-zYdhqnYo.js";import"./DirectionContext-DfkWVFdp.js";import"./as-child-button-DQqchX1Y.js";import"./overlay-events-DhPd2PaS.js";/* empty css                            */import"./PopoverPopup-BNIFcMCC.js";import"./useButton-0adXIdgO.js";import"./useTriggerFocusGuards-DIh638s_.js";import"./useOpenInteractionType-B4zKsadQ.js";import"./useValueChanged-CSyC_kyA.js";import"./inertValue-Bj0tOMAW.js";import"./useTriggerSwitchTransition-C69cl0Ii.js";import"./useAnchoredPopupScrollLock--tnzdbHD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D5Cux2pE.js";import"./PreviewCardPopup-DAJ_qegg.js";import"./use-group-length-D3mtCMr6.js";import"./circle-question-mark-DLznG6Jx.js";import"./triangle-alert-pQT4ndfR.js";import"./input-6Lx99hb5.js";import"./field-presentation-C-cj5MZU.js";/* empty css                    */import"./textarea-autosize-BTkCEpi0.js";import"./textarea-autosize-Du89-rPn.js";import"./form-context-BBNAkTKM.js";import"./button-FbN0dqQt.js";import"./index-B8k91cqS.js";import"./Indicator-q_xynnaA.js";import"./Button-_KlEvkjk.js";import"./loader-circle-Dooa_KMi.js";import"./useReportStepDraft-qEAASVwa.js";import"./useTranslation-Cx5iQgmp.js";import"./x-CYbIiRbu.js";import"./check-BepVgiEf.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
