import{i as o}from"./iframe-BmFy8gx5.js";import{H as b}from"./store-nXYqQJGc.js";import{P as v}from"./ProcessStepEditForm-s40DHfi-.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-Cpp8s6e4.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D4I-nucE.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-RcSCrUK3.js";import"./createLucideIcon-DdAF4A4O.js";import"./scale-Dp9gwdXY.js";import"./flask-conical-BHPim29m.js";import"./square-pen-CUIGyD3Z.js";import"./index-Byu4xxwg.js";import"./index-C0HSthtJ.js";import"./index-Bl0Mu4Nq.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-BQusO7t8.js";import"./form-provider-BuAuNbaZ.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-BW4hsRtB.js";import"./slot-BgtoY8HU.js";import"./useRender-C1RI1sQf.js";import"./useRenderElement-BRUWmUsH.js";import"./index.esm-x8OzaHY3.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-Rnztm-A6.js";import"./tooltip-core-D7kzYxr8.js";import"./tooltip-Bf_TAPNu.js";/* empty css                 */import"./overlay-anchored-DuX74vK_.js";import"./TooltipProvider-CQhoald4.js";import"./ReactStore-XvlN-JED.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Chyi0V44.js";import"./useIsoLayoutEffect-CMpXMOSj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-3ar1Hagy.js";import"./with-selector-CDNp6q0B.js";import"./FloatingRootStore-H7qyCmbS.js";import"./useOpenChangeComplete-jlh0XFma.js";import"./useAnimationFrame-DJZ-Hyvf.js";import"./useOnMount-BomyEwcx.js";import"./useTimeout-CssjjJGf.js";import"./useTransitionStatus-Cy6IttdT.js";import"./store-CUd645-I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BJ_y1Q__.js";import"./useBaseUiId-C8bLMbVc.js";import"./safePolygon-Cf6fROb1.js";import"./useFocus--awnJvLy.js";import"./usePopupHandleStore-vh2OUiQT.js";import"./FloatingPortalLite-D_5Htb0x.js";import"./usePositioner-BhJhsC1_.js";import"./DirectionContext-BZDtEjic.js";import"./as-child-button-Czd0pmNM.js";import"./overlay-events-D0PSJZY4.js";/* empty css                            */import"./PopoverPopup-B4SYvDOu.js";import"./useButton-D27Z3OPS.js";import"./useTriggerFocusGuards-BsfKUEfr.js";import"./useOpenInteractionType-BWk5PnIl.js";import"./useValueChanged-BtNHf73Z.js";import"./inertValue-DGzx0XV9.js";import"./useTriggerSwitchTransition-CtWKcz9k.js";import"./useAnchoredPopupScrollLock-Cp6rWloy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CKQCJuKM.js";import"./PreviewCardPopup-Bd_u0ACG.js";import"./use-group-length-CjXeQWZA.js";import"./circle-question-mark-r387hYmx.js";import"./triangle-alert-ULASz2ym.js";import"./input-BWeRd6bR.js";import"./field-presentation-DKG3XVDz.js";/* empty css                    */import"./textarea-autosize-BK_8qy-X.js";import"./textarea-autosize-DmUP6n1s.js";import"./form-context-C4c9q_yS.js";import"./button-B7MOjuOw.js";import"./index-B8k91cqS.js";import"./Indicator-AUZB7aDo.js";import"./Button-BEI8A76w.js";import"./loader-circle-BM-vnDPm.js";import"./useReportStepDraft-C2AlU6F-.js";import"./useTranslation-CO-LdhUb.js";import"./x-bxYnASmj.js";import"./check-CKaGoZhB.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
