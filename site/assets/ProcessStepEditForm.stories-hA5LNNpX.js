import{i as o}from"./iframe-BHTM7ICb.js";import{F as b}from"./store-Bd-GaJ7A.js";import{P as v}from"./ProcessStepEditForm-CcFJiKiT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CZoC0PK5.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BtIY51_x.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CizYmaU8.js";import"./createLucideIcon-Dyjsqi2X.js";import"./scale-CeZp9ev8.js";import"./flask-conical-B8YkDI05.js";import"./square-pen-CtQWcd_y.js";import"./index-D5ffGF5e.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-C2Ey9Oeo.js";import"./form-provider-BvEC190U.js";import"./numeric-defaults-CmUSL4q5.js";import"./form-BNevQacR.js";import"./slot-Cvjo6Gf2.js";import"./useRender-UUjKcALz.js";import"./useRenderElement-DAc_evNv.js";import"./index.esm-j0-3hAMd.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./label-dxeHnGNX.js";import"./tooltip-core-BiErk-BO.js";import"./tooltip-WGuxIHTM.js";/* empty css                 */import"./overlay-anchored-D-MTUNCS.js";import"./TooltipProvider-D6HmEtde.js";import"./ReactStore-j6EUT8N4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-rs4Ho6Q4.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BNECF3LD.js";import"./with-selector-B-uzoqSb.js";import"./FloatingRootStore-BZS18lq2.js";import"./useOpenChangeComplete-BakFGN74.js";import"./useAnimationFrame-BWFXTg9O.js";import"./useOnMount-D8dnaa7J.js";import"./useTimeout-DTNTl38g.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gFK3WbZy.js";import"./store-Da_0VK7u.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CRQZ4rPz.js";import"./useBaseUiId-DWTfcxuz.js";import"./safePolygon-Bn5ZXwCl.js";import"./useFocus-BghVD749.js";import"./usePopupHandleStore-B8Si4Gct.js";import"./FloatingPortalLite-C0ZzjZWB.js";import"./usePositioner-2TKNVUWI.js";import"./DirectionContext-Byd0PSVg.js";import"./as-child-button-Bv5fGdme.js";import"./overlay-events-BoFjlnqK.js";/* empty css                            */import"./PopoverPopup-BegDvYIe.js";import"./useButton-DE3X1SSh.js";import"./useTriggerFocusGuards-DHGTsR0y.js";import"./useOpenInteractionType-BE8N5s9f.js";import"./useValueChanged-BumPvHZR.js";import"./inertValue-1sdK9tIp.js";import"./useTriggerSwitchTransition-XPU3Ei6Z.js";import"./useAnchoredPopupScrollLock-CfO053qD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BIeCjaT1.js";import"./PreviewCardPopup-dezlBl7u.js";import"./use-group-length-DBSHiot9.js";import"./circle-question-mark-DisqLmbF.js";import"./triangle-alert-yG2FM8gq.js";import"./input-2mv95s7g.js";import"./field-presentation-TYreh_wH.js";/* empty css                    */import"./textarea-autosize-CQY03atL.js";import"./textarea-autosize-CXgd5c95.js";import"./form-context-DydIJ0rk.js";import"./button-D03WDxHs.js";import"./index-B8k91cqS.js";import"./Indicator-DMe9DXMG.js";import"./Button-DhaVe3Pc.js";import"./loader-circle-Dr6-wuvG.js";import"./useReportStepDraft-Y0SkTt-2.js";import"./useTranslation-DyFCJ5W1.js";import"./x-C3CR4xBS.js";import"./check-L2wSXasQ.js";const{expect:t,fn:l,userEvent:a,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,g={id:"step-73",name:"Mix ingredients",description:"Combine until smooth.",order:1,formulaId:"recipe-17"},ie={title:"Product examples/Recipes/Processing Step Edit Form",id:"modules-recipes-processing-step-edit-form",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual processing-step edit form. The two 24px square actions use the shared icon-sm size with zero horizontal inset; the former text-button inset cramped their icons. Validation, unsaved draft reporting, save/cancel handlers and saving guards remain the production implementation."}}},args:{activeProcessStep:g,stepId:73,isLoading:!1,onSubmit:l(),onCancel:l()},argTypes:{activeProcessStep:{control:!1},onSubmit:{control:!1},onCancel:{control:!1}}},r={play:async({canvasElement:n,args:e})=>{const p=d(n),s=p.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")}),m=p.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")});await t(s).toHaveClass("pf-button--icon-small"),await t(m).toHaveAttribute("type","button");const c=p.getByLabelText(o.t("formula:processStep.stepNameLabel"));await a.clear(c),await a.type(c,"Mix slowly"),await u(()=>t(b().getState().formula.formulaProcessSteps.stepDrafts.length).toBeGreaterThan(0)),await a.click(s),await u(()=>t(e.onSubmit).toHaveBeenCalledWith({id:"73",name:"Mix slowly",description:"Combine until smooth."})),await a.click(m),await t(e.onCancel).toHaveBeenCalledOnce()}},i={args:{isLoading:!0},play:async({canvasElement:n})=>{const e=d(n);await t(e.getByRole("button",{name:o.t("formula:processStep.saveAriaLabel")})).toBeDisabled(),await t(e.getByRole("button",{name:o.t("formula:processStep.cancelAriaLabel")})).toBeDisabled(),await t(e.getByLabelText(o.t("formula:processStep.stepNameLabel"))).toBeDisabled()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
