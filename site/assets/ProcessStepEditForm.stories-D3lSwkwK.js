import{i as o}from"./iframe-BO8qwF3U.js";import{H as b}from"./store-DCWke0RD.js";import{P as v}from"./ProcessStepEditForm-Bioogxb7.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-Dwygu_lw.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Dg6VPzyt.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DaUjF2qb.js";import"./createLucideIcon-DBy6UvyE.js";import"./scale-Dr5yFLCW.js";import"./flask-conical-DGWhQBbI.js";import"./square-pen-VUoaS1Nc.js";import"./index-Cd3YT6wU.js";import"./index-BmjRwF56.js";import"./index-CLQWh1hF.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-CSUHMxp3.js";import"./form-provider-CDWt5lTn.js";import"./numeric-defaults-C4vUe1JI.js";import"./form-DCp1WVpI.js";import"./slot-DrkhncW8.js";import"./useRender-CqLjSR56.js";import"./useRenderElement-CQTZMYhI.js";import"./index.esm-BxkZdquo.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-DPL2dekh.js";import"./tooltip-core-BhpFWqf7.js";import"./tooltip-CDFtYcig.js";/* empty css                 */import"./overlay-anchored-D-C54V76.js";import"./TooltipProvider-CCkoXjL8.js";import"./ReactStore-v6qU-lRC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bnjx8ex8.js";import"./useIsoLayoutEffect-CGVokDqC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CI4ExhLb.js";import"./with-selector-92Sr4bnX.js";import"./FloatingRootStore-DvNI61_t.js";import"./useOpenChangeComplete-BjNp8Xyx.js";import"./useAnimationFrame-Cg75LZEs.js";import"./useOnMount-v9iYAIih.js";import"./useTimeout-BOz7Mrvq.js";import"./useTransitionStatus-Kd0RIg5w.js";import"./store-CMS19Kdq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CU6rYCiB.js";import"./useBaseUiId-CRMKEYDc.js";import"./safePolygon-DQ8-1cH7.js";import"./useFocus-S7d_z8Pi.js";import"./usePopupHandleStore-DL3hP92D.js";import"./FloatingPortalLite-Dqk1IbrT.js";import"./usePositioner-Dm0_QklR.js";import"./DirectionContext--aLiqhlN.js";import"./as-child-button-YLQOt2Yz.js";import"./overlay-events-DXf-7Cyv.js";/* empty css                            */import"./PopoverPopup-Bto7cBHu.js";import"./useButton-ByW4Oq1S.js";import"./useTriggerFocusGuards-Xs4-5xh5.js";import"./useOpenInteractionType-CxEopp-b.js";import"./useValueChanged-BPVPwnDN.js";import"./inertValue-DK4AOO8V.js";import"./useTriggerSwitchTransition-DEZScqhx.js";import"./useAnchoredPopupScrollLock-Dn_Obi8a.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bsh8RSE7.js";import"./PreviewCardPopup-BEDyy4D2.js";import"./use-group-length-CPXwUHax.js";import"./circle-question-mark-DKaoKpPq.js";import"./triangle-alert-BbNsWqeH.js";import"./input-Dmqjk8r8.js";import"./field-presentation-DqESkF7F.js";/* empty css                    */import"./textarea-autosize-po0LuL2T.js";import"./textarea-autosize-DOGFfsQT.js";import"./form-context-BDGhn-Y2.js";import"./button-CWjRUTQO.js";import"./index-B8k91cqS.js";import"./Indicator-BdNTJxyn.js";import"./Button-pyGV5H6S.js";import"./loader-circle-BMd8Pvcj.js";import"./useReportStepDraft-DXHaet1H.js";import"./useTranslation-B4ku_A5i.js";import"./x-DeUujwDS.js";import"./check-DFbhTpJr.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
