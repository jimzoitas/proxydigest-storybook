import{i as o}from"./iframe-C9X2rscR.js";import{G as b}from"./store-CT_W0npF.js";import{P as v}from"./ProcessStepEditForm-BXT6xZ-1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-B6T7MK9L.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-xIkx4mkh.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Wb2iB5rG.js";import"./createLucideIcon-DcyWcAAE.js";import"./scale-DA558pvw.js";import"./flask-conical-Bh6YmhLJ.js";import"./square-pen-63X3f6Yi.js";import"./index-CGY8biYS.js";import"./index-rqKAmDQC.js";import"./index-B5BZtPXg.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DwDLLkdg.js";import"./form-provider-DGFzBwZ8.js";import"./numeric-defaults-Da8AK_45.js";import"./form-DoydYSz4.js";import"./slot-hnDq8bSo.js";import"./useRender-CT2J83i_.js";import"./useRenderElement-BF1zfwAb.js";import"./index.esm-DkGSYeBQ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Bd1iBwhM.js";import"./tooltip-core-Du1whDVb.js";import"./tooltip-691rvJlC.js";/* empty css                 */import"./overlay-anchored-D6iicc4R.js";import"./TooltipProvider-DBVuqlRE.js";import"./ReactStore-Ds1B4rqE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DMWqSN9D.js";import"./useIsoLayoutEffect-BCaNLONu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C3QiaH1K.js";import"./with-selector-B8Dkk0Cf.js";import"./FloatingRootStore-QpSR1wqQ.js";import"./useOpenChangeComplete-BVy9QO2z.js";import"./useAnimationFrame-ByqeIwlU.js";import"./useOnMount-BiU4gdj1.js";import"./useTimeout-DYneosaP.js";import"./useTransitionStatus-DSUSpoRc.js";import"./store-DrBbQ5oQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BBHwHjBc.js";import"./useBaseUiId-CaaBanrM.js";import"./safePolygon-ByWRx4ub.js";import"./useFocus-EIH8P9xA.js";import"./usePopupHandleStore-BpCHfbCx.js";import"./FloatingPortalLite-CJszSQCF.js";import"./usePositioner-D3dCigVI.js";import"./DirectionContext-gMVQnqdx.js";import"./as-child-button-Blv1_hnW.js";import"./overlay-events-WM2pYjXF.js";/* empty css                            */import"./PopoverPopup-zNh1yKgh.js";import"./useButton-B4Ehj8gX.js";import"./useTriggerFocusGuards-Dq20G9l7.js";import"./useOpenInteractionType-C3Au6N_Y.js";import"./useValueChanged-By-tcXQY.js";import"./inertValue-CFa0BrIc.js";import"./useTriggerSwitchTransition-BtrriDPy.js";import"./useAnchoredPopupScrollLock-BSOrfz2L.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CdxidW3-.js";import"./PreviewCardPopup-CARGrIJn.js";import"./use-group-length-t4skpaEG.js";import"./circle-question-mark-D8O2DnRz.js";import"./triangle-alert-BGy5L4kc.js";import"./input-gGxpvRcr.js";import"./field-presentation-BoiXSKmO.js";/* empty css                    */import"./textarea-autosize-BFbJRi8j.js";import"./textarea-autosize-C4sGQFpw.js";import"./form-context-DKVbYMnv.js";import"./button-C5KG3TLr.js";import"./index-B8k91cqS.js";import"./Indicator-Bstou-Qc.js";import"./Button-25jaFS2X.js";import"./loader-circle-DahMtjSj.js";import"./useReportStepDraft-J0H46taP.js";import"./useTranslation-CPzIp2EM.js";import"./x-DX35tw06.js";import"./check-CmngqARK.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
