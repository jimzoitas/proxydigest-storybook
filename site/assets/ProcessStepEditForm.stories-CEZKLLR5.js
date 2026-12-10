import{i as o}from"./iframe-BOeViK3F.js";import{F as b}from"./store-CsczHd_4.js";import{P as v}from"./ProcessStepEditForm-pTcAWBNc.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-9XXlYAun.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-D-jsleH9.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BigGu-k8.js";import"./createLucideIcon-CnpZjl7h.js";import"./scale-BatD9kMc.js";import"./flask-conical-BVOcGHe7.js";import"./square-pen-DdOuSmNF.js";import"./index-DnZcrk8g.js";import"./index-EhnpiE3I.js";import"./index-BLA9hec2.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-DMPIxd5N.js";import"./form-provider-BhgzXZWG.js";import"./numeric-defaults-CmUSL4q5.js";import"./form-DmSSGWlF.js";import"./slot-Bj95RXaa.js";import"./useRender-DHS8OZvd.js";import"./useRenderElement-CunoHyVm.js";import"./index.esm-B9tRK1HO.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-9NptFhVp.js";import"./tooltip-core-ClEObX-C.js";import"./tooltip-DFSsSbz1.js";/* empty css                 */import"./overlay-anchored-cijCEVFC.js";import"./TooltipProvider-zPAvEE7P.js";import"./ReactStore-D_vRC_4r.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DJ6yU_Kx.js";import"./useIsoLayoutEffect-BWamCV5m.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BKmzl7DZ.js";import"./with-selector-iPJOBHOF.js";import"./FloatingRootStore-D09T-XRi.js";import"./useOpenChangeComplete-DJzH64cT.js";import"./useAnimationFrame-DhG3GlBo.js";import"./useOnMount-CNo1-Rxv.js";import"./useTimeout-D_AVHOK7.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DtgshQTz.js";import"./store-DTE3N7o8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B52oWguO.js";import"./useBaseUiId-BtN52xcA.js";import"./safePolygon-Cibno8HQ.js";import"./useFocus-Bg9Wm5bs.js";import"./usePopupHandleStore-C18nUEdA.js";import"./FloatingPortalLite-BiS6jvvx.js";import"./usePositioner-BD5FmkfV.js";import"./DirectionContext--eRjRrIC.js";import"./as-child-button-CInJR-hV.js";import"./overlay-events-CqLvtqRl.js";/* empty css                            */import"./PopoverPopup-psCsgXs2.js";import"./useButton-u_f0FtJ1.js";import"./useTriggerFocusGuards-tYlPl1Ne.js";import"./useOpenInteractionType-BfmA0C81.js";import"./useValueChanged-PJHAD-Tr.js";import"./inertValue-CNgW5Qnh.js";import"./useTriggerSwitchTransition-QxGbXwZy.js";import"./useAnchoredPopupScrollLock-BmIWICKo.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C_OomFCv.js";import"./PreviewCardPopup-CyphVQhl.js";import"./use-group-length-BJdGVeZi.js";import"./circle-question-mark-BwQ9fMY1.js";import"./triangle-alert-1g5Z_xo_.js";import"./input-DFv0RsGo.js";import"./field-presentation-CXM5guLK.js";/* empty css                    */import"./textarea-autosize-FMqevnWT.js";import"./textarea-autosize-BkQGmHoG.js";import"./form-context-D8d0BnCP.js";import"./button-CT7844Rp.js";import"./index-B8k91cqS.js";import"./Indicator-BgGh7oT7.js";import"./Button-DbLw-6Za.js";import"./loader-circle-Cs7xFb2i.js";import"./useReportStepDraft-ZRWkkjCg.js";import"./useTranslation-DjswYjcp.js";import"./x-DUIzNqsq.js";import"./check-RIguMvIS.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ne={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
