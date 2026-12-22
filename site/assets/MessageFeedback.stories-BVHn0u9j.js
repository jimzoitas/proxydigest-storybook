import{r as v,j as r}from"./iframe-BoFvwZ_z.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DLijuMq-.js";import{B}from"./button-C8mruwEN.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-DYpTDjIl.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BBoN8DPm.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-rIaQhgsu.js";import"./dialog-DiCCWvUH.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-hwhFLwSe.js";import"./overlay-events-C0OC9oR1.js";import"./as-child-button-Cn3I3LUg.js";import"./AlertDialogTrigger-BthHXNbx.js";import"./DialogTrigger-DG5CWVaA.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./useRenderElement-BlTF8QMs.js";import"./useOpenInteractionType-CY0wWaJp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CgmL7EOZ.js";import"./useOnMount-Yhc9111a.js";import"./useAnimationFrame-S666-2mt.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DKArfAZy.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./reason-parts-BrnBRUwd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./useValueAsRef-CX3BV7-N.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./useTransitionStatus-p027k2SE.js";import"./useValueChanged-DA2Ri49U.js";import"./store-BSZ0lvNb.js";import"./useButton-BIpOFsOv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Ban0aTrJ.js";import"./composite-DrRmP47D.js";import"./inertValue-CaaieSYX.js";import"./usePopupHandleStore-DGOw_r75.js";import"./DialogRoot-LoMmeZNw.js";import"./x-uTz959Xy.js";import"./createLucideIcon-w4K3RC7v.js";import"./popover-plvhEqhZ.js";import"./overlay-anchored-CuIth3TT.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-ktVhwQPs.js";import"./useRender-DTv5buBI.js";import"./TooltipProvider-27rC1S3r.js";import"./safePolygon-CGEchP5e.js";import"./useFocus-B28qOwEh.js";import"./FloatingPortalLite-DyhN4Td3.js";import"./usePositioner-Cd59otKf.js";import"./DirectionContext-BF8gwR1H.js";import"./PopoverPopup-CA2hBqFp.js";import"./useTriggerFocusGuards-D66S1Kb_.js";import"./useTriggerSwitchTransition-Crk-514w.js";import"./useAnchoredPopupScrollLock-wLolPHmy.js";import"./ToolbarRootContext-BLLYRHFw.js";import"./PreviewCardPopup-Bghm-2c_.js";import"./use-group-length-CQ2gO4Bk.js";import"./thumbs-up-sJtXbwDF.js";import"./ban-7JfXt6h_.js";import"./index-B8k91cqS.js";import"./Indicator-DlXZ7P6o.js";import"./Button-BLatih9R.js";import"./loader-circle-u0UeDO1d.js";import"./index-BQtWxsvZ.js";import"./helpers-czv1ikXB.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-C4bT7X19.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-bzxVHlB3.js";import"./scale-CmYrgcwf.js";import"./flask-conical-SRHny-1f.js";import"./square-pen-kO237akX.js";import"./index-D_uM02Q_.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Positive feedback"
    }));
    await userEvent.click(within(document.body).getByRole("button", {
      name: getFeedbackOptions(args.scope, "positive")[0].label
    }));
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await userEvent.click(c.getByRole("button", {
      name: "Clear local feedback"
    }));
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeEnabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Positive feedback"
    });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "negative"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    pending: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await expect(c.getByRole("button", {
      name: "Negative feedback"
    })).toBeDisabled();
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    scope: WebSocketScopeSchema.enum.regulatory_agent
  }
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  }
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const mt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,mt as __namedExportsOrder,pt as default};
