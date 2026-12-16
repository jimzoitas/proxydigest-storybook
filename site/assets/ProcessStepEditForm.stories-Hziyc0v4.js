import{i as o}from"./iframe-C0bvcu5-.js";import{H as b}from"./store-CPi2_cLv.js";import{P as v}from"./ProcessStepEditForm-6mJcPMnU.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BGYTr7Sx.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DJAzc6a6.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-VX4FCwVZ.js";import"./createLucideIcon-DMzETc0P.js";import"./scale-DJl60BZg.js";import"./flask-conical-CvROK4_8.js";import"./square-pen-CnrOkecY.js";import"./index-CgaDz1gI.js";import"./index-BsYJxw-U.js";import"./index-DA-P1CVm.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CgRgNvR2.js";import"./form-provider-Bf5WOOSl.js";import"./numeric-defaults-wITmVIrV.js";import"./form-DktFSt5q.js";import"./slot-BkrYB7KU.js";import"./useRender-CUmWKEfo.js";import"./useRenderElement-C2gk2x9g.js";import"./index.esm-Bqwxp0Gc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DShqPVJ9.js";import"./tooltip-core-tXWYXLw5.js";import"./tooltip-BqqMB7Ch.js";/* empty css                 */import"./overlay-anchored-DrHnP5pe.js";import"./TooltipProvider-Bqj1OQSz.js";import"./ReactStore-CKKiWn-K.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CrEA8qA-.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-2VbyoRbP.js";import"./with-selector-BGN-894B.js";import"./FloatingRootStore-0_wDsPUn.js";import"./useOpenChangeComplete-Dcs8PMF0.js";import"./useAnimationFrame-bVAcItaH.js";import"./useOnMount-DELtq7Qa.js";import"./useTimeout-CBUbJ5Vp.js";import"./useTransitionStatus-oLds7LT1.js";import"./store-BuwtRqYM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CsMKhEen.js";import"./useBaseUiId-CMEm2ptJ.js";import"./safePolygon-73KSv2aG.js";import"./useFocus-B34mLBJu.js";import"./usePopupHandleStore-BqUf0EJs.js";import"./FloatingPortalLite-BkQ6CMnB.js";import"./usePositioner-Dqz-Kduu.js";import"./DirectionContext-cKO4YBU6.js";import"./as-child-button-r1ewFOpt.js";import"./overlay-events-DMtksgIi.js";/* empty css                            */import"./PopoverPopup-D2AL_IPI.js";import"./useButton-DLSAiVHl.js";import"./useTriggerFocusGuards-CXeIj73Y.js";import"./useOpenInteractionType-e1f8aXsf.js";import"./useValueChanged-KnxDNrtE.js";import"./inertValue-BShNnttv.js";import"./useTriggerSwitchTransition-CSUh0uAH.js";import"./useAnchoredPopupScrollLock-DzGioaOr.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dt210IFC.js";import"./PreviewCardPopup-D3LiVj2B.js";import"./use-group-length-z0EL9b0t.js";import"./circle-question-mark-Dxp6Ts4C.js";import"./triangle-alert-Cw7c6nDL.js";import"./input-3IkB-DDx.js";import"./field-presentation-C0SYD0Y5.js";/* empty css                    */import"./textarea-autosize-Bi1fWwCo.js";import"./textarea-autosize-BnDiivgk.js";import"./form-context-Fd4tJ7oj.js";import"./button-6BTwAnSv.js";import"./index-B8k91cqS.js";import"./Indicator-B0wb17Et.js";import"./Button-Bx0z3sLR.js";import"./loader-circle-D7mZOh4i.js";import"./useReportStepDraft-Blj91qFQ.js";import"./useTranslation-BnhhVv9e.js";import"./x-pvhrTLwD.js";import"./check-_xkggLkQ.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
