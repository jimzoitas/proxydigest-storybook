import{i as o}from"./iframe-D5_-_7b-.js";import{F as b}from"./store-CHj9aozr.js";import{P as v}from"./ProcessStepEditForm-CLebY12L.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BdMCtwWn.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DXW96JX2.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bp46xeYM.js";import"./createLucideIcon-DnJSehmv.js";import"./scale-e6PGT0sn.js";import"./flask-conical-Px_H1bua.js";import"./square-pen-BgGOm4L3.js";import"./index-CVOS4rCx.js";import"./index-j_raf0my.js";import"./index-Cg44na39.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-2IU26wlv.js";import"./form-provider-DQkgyWrq.js";import"./numeric-defaults-ob1_9KxY.js";import"./form-mczGDSMW.js";import"./slot-Dql3YBFn.js";import"./useRender-BjZLshrO.js";import"./useRenderElement-DizQH-lk.js";import"./index.esm-XUxKpiNb.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-e8ovAkG-.js";import"./tooltip-core-IFKqHk0O.js";import"./tooltip-DwXiU88b.js";/* empty css                 */import"./overlay-anchored-BOaodx3O.js";import"./TooltipProvider-CjncBO0w.js";import"./ReactStore-BDTZwqMU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BcpASX9V.js";import"./useIsoLayoutEffect-DW-Qtnzg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-fRw4DeQi.js";import"./with-selector-DLC24Vbx.js";import"./FloatingRootStore-DOIRT6zv.js";import"./useOpenChangeComplete-B-z6Gomc.js";import"./useAnimationFrame-CAmTLbA9.js";import"./useOnMount-BiORA3HB.js";import"./useTimeout-CtmQKy2y.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cz3AhB68.js";import"./store-B9dN9T5m.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BPmmDdZL.js";import"./useBaseUiId-CAAr7KqR.js";import"./safePolygon-BDDBi4Sz.js";import"./useFocus-BUeUSxEy.js";import"./usePopupHandleStore-DBihsyNl.js";import"./FloatingPortalLite-BBTWPUQP.js";import"./usePositioner-Cr8c7bYn.js";import"./DirectionContext-BYwSUOap.js";import"./as-child-button-CePUMDm1.js";import"./overlay-events-vfO38btz.js";/* empty css                            */import"./PopoverPopup-BemlRi5S.js";import"./useButton-N2ogYsly.js";import"./useTriggerFocusGuards-Lbowv5wb.js";import"./useOpenInteractionType-DchFalSb.js";import"./useValueChanged-Bi4jDh3J.js";import"./inertValue-DswLe6_6.js";import"./useTriggerSwitchTransition-DLVWkHe0.js";import"./useAnchoredPopupScrollLock-CAwcmW03.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-UiahR-x0.js";import"./PreviewCardPopup-Dd_UA0gO.js";import"./use-group-length-BjgmojyH.js";import"./circle-question-mark-DEB-LHLH.js";import"./triangle-alert-Chz59WaA.js";import"./input-CknK3x1Q.js";import"./field-presentation-CA7gg4Ey.js";/* empty css                    */import"./textarea-autosize-5MK4p-VB.js";import"./textarea-autosize-BeX83z6U.js";import"./form-context-BtRpYv9D.js";import"./button-B-1Y6ZFU.js";import"./index-B8k91cqS.js";import"./Indicator-DFdfAGib.js";import"./Button-DtSPK8_9.js";import"./loader-circle-C_xMNBxc.js";import"./useReportStepDraft-POKyc6lE.js";import"./useTranslation-Cf8GsIiW.js";import"./x-cXOneqUd.js";import"./check-Bfa3kCNZ.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
