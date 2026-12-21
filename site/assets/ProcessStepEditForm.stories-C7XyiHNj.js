import{i as o}from"./iframe-Do6wR9px.js";import{H as b}from"./store-CwaFfoMF.js";import{P as v}from"./ProcessStepEditForm-86itqJvh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CukKDcj5.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Dh9yCMjs.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CFWbAePx.js";import"./createLucideIcon-D9t0PjYw.js";import"./scale-D5c5mQ0l.js";import"./flask-conical-CiygQQz9.js";import"./square-pen-CxWbHV6C.js";import"./index-Ch79dLN8.js";import"./index-5uq8aM0c.js";import"./index-CwveWABQ.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-DB9nn_o_.js";import"./form-provider-Baz7g-lU.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-CuG_hLUI.js";import"./slot-BGq2uubj.js";import"./useRender-BJ-7AyyC.js";import"./useRenderElement-DuwmxAOI.js";import"./index.esm-COQG7lxQ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-BscADbfi.js";import"./tooltip-core-B1EQzTVj.js";import"./tooltip-Yvx4nQIj.js";/* empty css                 */import"./overlay-anchored-Cg1x-CFE.js";import"./TooltipProvider-BB1A1XrZ.js";import"./ReactStore-C0jyCGU_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cj-xqvic.js";import"./useIsoLayoutEffect-BlxX8FXE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DJA63h5F.js";import"./with-selector-DcOvkI7q.js";import"./FloatingRootStore-BwTkfi12.js";import"./useOpenChangeComplete-D8yBsJiY.js";import"./useAnimationFrame-C6dyqjbi.js";import"./useOnMount-C09pZT3V.js";import"./useTimeout-DqwDp3JN.js";import"./useTransitionStatus-Bb1SU8Ep.js";import"./store-vwyBCppj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BtgWDiKF.js";import"./useBaseUiId-CvthjnWY.js";import"./safePolygon-DBsEEcPD.js";import"./useFocus-2db_ntNK.js";import"./usePopupHandleStore-BbUYRJWO.js";import"./FloatingPortalLite-Bs9zxX_7.js";import"./usePositioner-C4jytKRQ.js";import"./DirectionContext-CtASsVIb.js";import"./as-child-button-ChKN7ypB.js";import"./overlay-events-B0Ip21jA.js";/* empty css                            */import"./PopoverPopup-BxOJDVkE.js";import"./useButton-D1zZzXhi.js";import"./useTriggerFocusGuards-CkcY15QX.js";import"./useOpenInteractionType-BfSMlkJk.js";import"./useValueChanged-klhZQKXS.js";import"./inertValue-DdZ7nkyu.js";import"./useTriggerSwitchTransition-GBNm7M6c.js";import"./useAnchoredPopupScrollLock-CUbK0Z-v.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-9aRbrtte.js";import"./PreviewCardPopup-DSGBYY5n.js";import"./use-group-length-9_XhDpVK.js";import"./circle-question-mark-CT57X6sM.js";import"./triangle-alert-CqEfOk9v.js";import"./input-Z_Rw5455.js";import"./field-presentation-DHaVELFd.js";/* empty css                    */import"./textarea-autosize-DKmTtxt8.js";import"./textarea-autosize-DtYQvo4L.js";import"./form-context-LhtXzjGJ.js";import"./button-DXfWx-YY.js";import"./index-B8k91cqS.js";import"./Indicator-CuDdeidz.js";import"./Button-CABJw-pM.js";import"./loader-circle-B2FoTDQZ.js";import"./useReportStepDraft-DqSgf5lH.js";import"./useTranslation-CTEWgD5H.js";import"./x-DuXyqQvU.js";import"./check-BAtlRCo1.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
