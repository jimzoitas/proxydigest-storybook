import{i as o}from"./iframe-DrVHGQTi.js";import{H as b}from"./store-DIQk8nml.js";import{P as v}from"./ProcessStepEditForm-CsDRWy5p.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-TgwPqAnF.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D4GnoI15.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CR4ckp3Q.js";import"./createLucideIcon-DOHvgQcE.js";import"./scale-CCS5SWI6.js";import"./flask-conical-DW0OfZ9m.js";import"./square-pen-DiLnGk8k.js";import"./index-CgfeL2VK.js";import"./index-Bn9Vl61y.js";import"./index-2KtG9tYN.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-Cw6hrxQu.js";import"./form-provider-Bl9xzzgs.js";import"./numeric-defaults-BBH2NAi5.js";import"./form-Kyr1RfKk.js";import"./slot-Dw7NhugM.js";import"./useRender-D3zMH--z.js";import"./useRenderElement-BqAFaMvb.js";import"./index.esm-Cb48JRQU.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DnF-3ZeN.js";import"./tooltip-core-wze97MaV.js";import"./tooltip-nH3XgRbH.js";/* empty css                 */import"./overlay-anchored-CdznZBWr.js";import"./TooltipProvider-7eSmx_le.js";import"./ReactStore-CGIy5z1j.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-KXV5NgUz.js";import"./useIsoLayoutEffect-DdFFTorP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-wqCX8BAK.js";import"./with-selector-BsU0TJXl.js";import"./FloatingRootStore-CS2Smsa1.js";import"./useOpenChangeComplete-wVZLChxe.js";import"./useAnimationFrame-DtCf9y7L.js";import"./useOnMount-8SjbiXHe.js";import"./useTimeout-Pvs290cT.js";import"./useTransitionStatus-S3jYX3vo.js";import"./store-C-5NtYCD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C9D_JNRH.js";import"./useBaseUiId-VOMxHd2G.js";import"./safePolygon-ADcfes9t.js";import"./useFocus-B8246p3u.js";import"./usePopupHandleStore-DU0r-Jfs.js";import"./FloatingPortalLite-CHvXxFeg.js";import"./usePositioner-BrPzx-k6.js";import"./DirectionContext-D6QFpV7Y.js";import"./as-child-button-2wbbf7qn.js";import"./overlay-events-mEX6qcm0.js";/* empty css                            */import"./PopoverPopup-CDqW_5pp.js";import"./useButton-CqohSufa.js";import"./useTriggerFocusGuards-CgFtDggW.js";import"./useOpenInteractionType-B6jBe0vo.js";import"./useValueChanged-BmzHuZ4_.js";import"./inertValue-Bc_Hv35y.js";import"./useTriggerSwitchTransition-BBcyvB_A.js";import"./useAnchoredPopupScrollLock-BKM9uPIi.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-VyjNHP31.js";import"./PreviewCardPopup-vlakBo-r.js";import"./use-group-length-CtbKSwJU.js";import"./circle-question-mark-qz2u1qQ_.js";import"./triangle-alert-BMy4CBQe.js";import"./input-DNg65FSy.js";import"./field-presentation-B4vttwBY.js";/* empty css                    */import"./textarea-autosize-D5npoiw4.js";import"./textarea-autosize-HySriEZV.js";import"./form-context-LKRNpL3N.js";import"./button-CYjpxHdo.js";import"./index-B8k91cqS.js";import"./Indicator-DqHMp9rr.js";import"./Button-BoxyJSz5.js";import"./loader-circle-Car49W5z.js";import"./useReportStepDraft-DB77fhmD.js";import"./useTranslation-CFIUwX0u.js";import"./x-DHGNFufk.js";import"./check-AmQ5LvWo.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
